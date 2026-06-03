import supabase from '../lib/supabase';

export const STATUS_FIELDS = [
  'contacted',
  'payment_received',
  'land_allotted',
  'welcome_sent',
  'first_delivery',
  'second_delivery',
  'third_delivery',
  'active_customer',
  'cancelled',
];

export const mapFormToWaitlist = (formData, userId) => ({
  user_id: userId,
  full_name: formData.fullName.trim(),
  phone_number: formData.phoneNumber.trim(),
  whatsapp_number: formData.whatsappNumber?.trim() || formData.phoneNumber.trim(),
  email: formData.email?.trim() || null,
  locality: formData.villageLocality?.trim() || null,
  area: formData.area?.trim() || null,
  pincode: formData.pincode?.trim() || null,
  address: formData.fullAddress.trim(),
  season: formData.seasonInterest || null,
  vegetables: formData.vegetablesInterested || [],
  family_size: formData.familySize || null,
  delivery_frequency: formData.deliveryFrequency || null,
  monthly_budget: formData.monthlyVegetableBudget || null,
  whatsapp_consent: Boolean(formData.whatsappUpdatesConsent),
});

export const fetchMyWaitlist = async (userId) => {
  const { data, error } = await supabase
    .from('waitlist')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  return data;
};

export const submitWaitlist = async (formData, userId) => {
  const existing = await fetchMyWaitlist(userId);
  const payload = mapFormToWaitlist(formData, userId);

  if (existing) {
    const { data, error } = await supabase
      .from('waitlist')
      .update(payload)
      .eq('id', existing.id)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  const { data, error } = await supabase
    .from('waitlist')
    .insert([payload])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const fetchWaitlist = async ({
  search = '',
  season = '',
  statusFilter = '',
} = {}) => {
  let query = supabase
    .from('waitlist')
    .select('*')
    .order('created_at', { ascending: false });

  if (season) {
    query = query.eq('season', season);
  }

  if (statusFilter === 'new') {
    query = query.eq('contacted', false);
  } else if (statusFilter === 'contacted') {
    query = query.eq('contacted', true);
  } else if (statusFilter === 'payment_received') {
    query = query.eq('payment_received', true);
  } else if (statusFilter === 'land_allotted') {
    query = query.eq('land_allotted', true);
  } else if (statusFilter === 'active_customer') {
    query = query.eq('active_customer', true);
  }

  const term = search.trim();
  if (term) {
    const pattern = `%${term}%`;
    query = query.or(
      `full_name.ilike.${pattern},phone_number.ilike.${pattern},email.ilike.${pattern},whatsapp_number.ilike.${pattern}`
    );
  }

  const { data, error } = await query;
  if (error) throw error;
  return data || [];
};

export const updateWaitlistEntry = async (id, updates) => {
  const { data, error } = await supabase
    .from('waitlist')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteWaitlistEntry = async (id) => {
  const { error } = await supabase.from('waitlist').delete().eq('id', id);
  if (error) throw error;
};

export const computeAnalytics = (rows) => ({
  total: rows.length,
  newLeads: rows.filter((r) => !r.contacted).length,
  contacted: rows.filter((r) => r.contacted).length,
  paymentReceived: rows.filter((r) => r.payment_received).length,
  landAllotted: rows.filter((r) => r.land_allotted).length,
  activeCustomers: rows.filter((r) => r.active_customer).length,
  cancelled: rows.filter((r) => r.cancelled).length,
});

const CSV_HEADERS = [
  'Full Name',
  'Phone',
  'WhatsApp',
  'Email',
  'Locality',
  'Area',
  'Pincode',
  'Address',
  'Season',
  'Vegetables',
  'Family Size',
  'Delivery Frequency',
  'Monthly Budget',
  'Contacted',
  'Payment Received',
  'Land Allotted',
  'Active Customer',
  'Notes',
  'Created At',
];

const escapeCsv = (value) => {
  const str = value == null ? '' : String(value);
  if (/[",\n]/.test(str)) return `"${str.replace(/"/g, '""')}"`;
  return str;
};

export const buildWaitlistCsv = (rows) => {
  const lines = [
    CSV_HEADERS.join(','),
    ...rows.map((row) =>
      [
        row.full_name,
        row.phone_number,
        row.whatsapp_number,
        row.email,
        row.locality,
        row.area,
        row.pincode,
        row.address,
        row.season,
        (row.vegetables || []).join('; '),
        row.family_size,
        row.delivery_frequency,
        row.monthly_budget,
        row.contacted ? 'Yes' : 'No',
        row.payment_received ? 'Yes' : 'No',
        row.land_allotted ? 'Yes' : 'No',
        row.active_customer ? 'Yes' : 'No',
        row.notes,
        row.created_at,
      ]
        .map(escapeCsv)
        .join(',')
    ),
  ];
  return lines.join('\n');
};

export const downloadWaitlistCsv = (rows, filename) => {
  const csv = buildWaitlistCsv(rows);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};
