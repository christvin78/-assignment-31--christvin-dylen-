import { List, Card } from "antd";

/*
  ❗ SSR PENJELASAN:
  - Halaman ini selalu dirender di server setiap request.
  - fetch() dengan cache: 'no-store' → fresh data setiap kali.
  - Cocok untuk data yang selalu berubah (dashboard, stock harga, user session).
*/

export const dynamic = "force-dynamic"; // memastikan SSR

export default async function SSRStudentsPage() {
  const res = await fetch("https://dummyjson.com/users", {
    cache: "no-store", // SSR
  });

  const data = await res.json();

  return (
    <div style={{ padding: 20 }}>
      <h1>SSR Students</h1>

      <List
        grid={{ gutter: 16, column: 3 }}
        dataSource={data.users}
        renderItem={(item) => (
          <List.Item>
            <Card title={item.firstName}>
              Email: {item.email}
              <br />
              Age: {item.age}
            </Card>
          </List.Item>
        )}
      />
    </div>
  );
}
