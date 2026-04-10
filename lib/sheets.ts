export interface Product {
  id: string;
  name: string;
  size: string;
  price: number;
  stock: boolean;
  description: string;
}

export async function getProducts(): Promise<Product[]> {
  const apiKey = process.env.GOOGLE_SHEETS_API_KEY;
  const sheetId = process.env.GOOGLE_SHEET_ID;

  if (!apiKey || !sheetId) {
    throw new Error("Missing Google Sheets environment variables");
  }

  const range = "Sheet1!A2:F100";
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${range}?key=${apiKey}`;

  const res = await fetch(url, { next: { revalidate: 60 } });

  if (!res.ok) {
    throw new Error(`Google Sheets API error: ${res.statusText}`);
  }

  const data = await res.json();
  const rows: string[][] = data.values ?? [];

  return rows
    .filter((row) => row.length >= 4)
    .map((row, index) => ({
      id: String(index + 1),
      name: row[0] ?? "",
      size: row[1] ?? "",
      price: parseFloat(row[2]) || 0,
      stock: row[3]?.toLowerCase() === "true" || row[3]?.toLowerCase() === "yes",
      description: row[4] ?? "",
    }))
    .filter((p) => p.name && p.price > 0);
}
