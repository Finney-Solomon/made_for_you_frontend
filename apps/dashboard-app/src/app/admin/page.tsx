async function getOverview() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/overview`, {
    cache: 'no-store',
    credentials: 'include' as any
  });
  if (!res.ok) return null;
  return res.json();
}

export default async function AdminPage() {
  const data = await getOverview();
  const overview = data?.data;

  if (!overview) {
    return <div>Login as admin to view analytics.</div>;
  }

  return (
    <div>
      <h2>Admin Overview</h2>
      <p>Total Users: {overview.totalUsers}</p>
      <p>Total Stores: {overview.totalStores}</p>
      <p>Total Products: {overview.totalProducts}</p>
      <p>Total Orders: {overview.totalOrders}</p>
      <p>Total Revenue: ₹{overview.totalRevenue}</p>
    </div>
  );
}
