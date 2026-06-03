import { createClient } from '@supabase/supabase-js';
import crypto from 'node:crypto';

const supabaseUrl = process.env.VITE_SUPABASE_URL || 'https://qpwpuzlxaciljoxmkxmp.supabase.co';
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || '';
if (!supabaseAnonKey) {
  console.error('Missing VITE_SUPABASE_ANON_KEY in environment. Aborting.');
  process.exit(1);
}

const anonClient = createClient(supabaseUrl, supabaseAnonKey, {
  auth: { persistSession: false },
});

const rand = () => crypto.randomBytes(4).toString('hex');

const report = {};

async function run() {
  console.log('Starting Phase 3 verification script...');

  // 1. Create test customer
  const customerEmail = `test_customer_${rand()}@example.com`;
  const customerPassword = 'Test123!';
  try {
    const { data: signData, error: signErr } = await anonClient.auth.signUp({
      email: customerEmail,
      password: customerPassword,
      options: { data: { full_name: 'Test Customer', phone_number: '9999999999', role: 'customer' } },
    });
    if (signErr) throw signErr;
    report.customerSignup = 'OK';
    console.log('Customer signed up:', customerEmail);
  } catch (err) {
    report.customerSignup = `ERR: ${err.message}`;
    console.error('Customer signup failed', err.message);
  }

  // 2. Customer login
  let customerSession = null;
  try {
    const { data: loginData, error: loginErr } = await anonClient.auth.signInWithPassword({
      email: customerEmail,
      password: customerPassword,
    });
    if (loginErr) throw loginErr;
    customerSession = loginData.session;
    if (!customerSession) throw new Error('No session returned');
    report.customerLogin = 'OK';
    console.log('Customer logged in');
  } catch (err) {
    report.customerLogin = `ERR: ${err.message}`;
    console.error('Customer login failed', err.message);
  }

  // Create a new client scoped to the customer session
  const custClient = createClient(supabaseUrl, supabaseAnonKey, {
    auth: { persistSession: false },
  });
  if (customerSession) custClient.auth.setSession(customerSession);

  // Get user id and profile
  let userId = null;
  try {
    const { data: userData } = await custClient.auth.getUser();
    userId = userData.user?.id;
    if (!userId) throw new Error('user id not found');
    report.customerUserFetched = 'OK';
  } catch (err) {
    report.customerUserFetched = `ERR: ${err.message}`;
  }

  // 4. Submit waitlist
  let waitlistEntry = null;
  try {
    const payload = {
      user_id: userId,
      full_name: 'Test Customer',
      phone_number: '9999999999',
      whatsapp_number: '919999999999',
      email: customerEmail,
      address: '123 Test St',
      season: 'Winter Harvest',
      vegetables: ['spinach','broccoli'],
    };
    const { data, error } = await custClient.from('waitlist').insert([payload]).select().single();
    if (error) throw error;
    waitlistEntry = data;
    report.waitlistSubmit = 'OK';
    console.log('Waitlist created id=', data.id);
  } catch (err) {
    report.waitlistSubmit = `ERR: ${err.message}`;
    console.error('Waitlist submit failed', err.message);
  }

  // 5. Data saved in Supabase: fetch profile and waitlist as customer
  try {
    const { data: profileData, error: pErr } = await custClient.from('profiles').select('*').eq('id', userId).single();
    if (pErr) throw pErr;
    report.profileExists = profileData && profileData.id === userId ? 'OK' : 'MISSING';
  } catch (err) {
    report.profileExists = `ERR: ${err.message}`;
  }

  try {
    const { data: wl, error: wlErr } = await custClient.from('waitlist').select('*').eq('user_id', userId).order('created_at', { ascending: false }).limit(1).maybeSingle();
    if (wlErr) throw wlErr;
    report.waitlistExists = wl ? 'OK' : 'MISSING';
  } catch (err) {
    report.waitlistExists = `ERR: ${err.message}`;
  }

  // 8/9: As customer, try to update status (should NOT be allowed per RLS for some operations)
  let statusUpdateAllowedForCustomer = false;
  try {
    if (!waitlistEntry) throw new Error('no waitlist');
    const { data: upd, error: updErr } = await custClient.from('waitlist').update({ contacted: true }).eq('id', waitlistEntry.id).select().single();
    if (updErr) {
      // likely blocked by RLS
      statusUpdateAllowedForCustomer = false;
      report.customerStatusUpdate = `BLOCKED (${updErr.message})`;
    } else {
      statusUpdateAllowedForCustomer = true;
      report.customerStatusUpdate = 'ALLOWED';
    }
  } catch (err) {
    report.customerStatusUpdate = `ERR: ${err.message}`;
  }

  // 6. Create admin account (signup with role=admin) and login
  const adminEmail = `test_admin_${rand()}@example.com`;
  const adminPassword = 'Admin123!';
  let adminSession = null;
  try {
    const { data: asd, error: signErr } = await anonClient.auth.signUp({
      email: adminEmail,
      password: adminPassword,
      options: { data: { full_name: 'Test Admin', phone_number: '911111111111', role: 'admin' } },
    });
    if (signErr) throw signErr;
    const { data: loginData, error: loginErr } = await anonClient.auth.signInWithPassword({ email: adminEmail, password: adminPassword });
    if (loginErr) throw loginErr;
    adminSession = loginData.session;
    report.adminSignupLogin = 'OK';
    console.log('Admin created and logged in');
  } catch (err) {
    report.adminSignupLogin = `ERR: ${err.message}`;
    console.error('Admin signup/login failed', err.message);
  }

  const adminClient = createClient(supabaseUrl, supabaseAnonKey, { auth: { persistSession: false } });
  if (adminSession) adminClient.auth.setSession(adminSession);

  // 7. Admin fetch all waitlist rows
  let adminWaitlistRows = [];
  try {
    const { data: rows, error } = await adminClient.from('waitlist').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    adminWaitlistRows = rows || [];
    report.adminFetchWaitlist = 'OK';
    console.log('Admin fetched waitlist rows:', adminWaitlistRows.length);
  } catch (err) {
    report.adminFetchWaitlist = `ERR: ${err.message}`;
  }

  // 8. Admin updates status and notes for the test customer
  try {
    if (!waitlistEntry) throw new Error('no waitlist to update');
    const updates = { contacted: true, payment_received: true, welcome_sent: true, notes: 'Test note from admin' };
    const { data: updated, error } = await adminClient.from('waitlist').update(updates).eq('id', waitlistEntry.id).select().single();
    if (error) throw error;
    report.adminUpdateStatus = 'OK';
    console.log('Admin updated waitlist, id=', updated.id);
  } catch (err) {
    report.adminUpdateStatus = `ERR: ${err.message}`;
  }

  // 8b. Verify customer sees updated status
  try {
    const { data: wl2, error } = await custClient.from('waitlist').select('*').eq('user_id', userId).order('created_at', { ascending: false }).limit(1).maybeSingle();
    if (error) throw error;
    const sees = wl2 && wl2.contacted && wl2.payment_received && wl2.welcome_sent;
    report.customerSeesAdminUpdate = sees ? 'OK' : 'MISSING';
  } catch (err) {
    report.customerSeesAdminUpdate = `ERR: ${err.message}`;
  }

  // 10. Admin search by name
  try {
    const { data: searchRes, error } = await adminClient.from('waitlist').select('*').ilike('full_name', '%Test Customer%');
    if (error) throw error;
    report.adminSearch = Array.isArray(searchRes) && searchRes.length > 0 ? 'OK' : 'NO_RESULTS';
  } catch (err) {
    report.adminSearch = `ERR: ${err.message}`;
  }

  // 11. Admin filters (season)
  try {
    const { data: seasonRes, error } = await adminClient.from('waitlist').select('*').eq('season', 'Winter Harvest');
    if (error) throw error;
    report.adminFilterSeason = Array.isArray(seasonRes) ? 'OK' : 'ERR';
  } catch (err) {
    report.adminFilterSeason = `ERR: ${err.message}`;
  }

  // 12. Admin delete customer waitlist
  try {
    const { error } = await adminClient.from('waitlist').delete().eq('id', waitlistEntry.id);
    if (error) throw error;
    report.adminDeleteWaitlist = 'OK';
    console.log('Admin deleted test waitlist entry');
  } catch (err) {
    report.adminDeleteWaitlist = `ERR: ${err.message}`;
  }

  // 13. Route protection & RLS: Ensure customer cannot read other rows (create another user and verify)
  try {
    // Create other user
    const otherEmail = `other_${rand()}@example.com`;
    const otherPass = 'Other123!';
    await anonClient.auth.signUp({ email: otherEmail, password: otherPass, options: { data: { full_name: 'Other', phone_number: '9000000000', role: 'customer' } } });
    const { data: oLogin } = await anonClient.auth.signInWithPassword({ email: otherEmail, password: otherPass });
    const otherClient = createClient(supabaseUrl, supabaseAnonKey, { auth: { persistSession: false } });
    otherClient.auth.setSession(oLogin.session);
    // other tries to fetch all waitlist
    const { data: otherRows, error } = await otherClient.from('waitlist').select('*');
    if (error) throw error;
    // otherRows should be empty or only their own (likely none)
    const otherCanSeeMany = otherRows.length > 1;
    report.rlsProtection = otherCanSeeMany ? 'BROKEN' : 'OK';
  } catch (err) {
    report.rlsProtection = `ERR: ${err.message}`;
  }

  // Final report dump
  console.log('\n=== VERIFICATION REPORT ===');
  for (const k of Object.keys(report)) {
    console.log(k.padEnd(30), report[k]);
  }

  process.exit(0);
}

run().catch((e) => {
  console.error('Fatal error', e);
  process.exit(1);
});
