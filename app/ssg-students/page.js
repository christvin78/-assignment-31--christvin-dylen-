import { List, Card } from "antd";

/*
  ❗ SSG PENJELASAN:
  - Halaman ini akan di-*generate* saat build.
  - fetch() dengan default cache = 'force-cache' membuat data diambil sekali.
  - Cocok untuk data yang jarang berubah (artikel, produk, halaman statis).
*/

export const dynamic = "force-static"; // memastikan SSG penuh

export default async function SSGStudentsPage() {
  const res = await fetch("https://dummyjson.com/users", {
    cache: "force-cache", // SSG
  });

  const data = await res.json();

  return (
    <div style={{ padding: 20 }}>
      <h1>SSG Students</h1>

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
