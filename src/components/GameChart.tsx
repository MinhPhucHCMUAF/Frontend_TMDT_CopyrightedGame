import { BarChart } from "@mui/x-charts/BarChart";
export function GameChart({
  games,
  categories,
}: {
  games: any;
  categories: any;
}) {
  const dataCategories = categories.map((cate: any) => ({
    category: cate.name,
    total: games.filter((g: any) => Number(g.categoryID) === Number(cate.id))
      .length,
  }));
  return (
    <BarChart
      dataset={dataCategories}
      xAxis={[
        {
          scaleType: "band",
          dataKey: "category",
          colorMap: {
            type: "ordinal",
            colors: ["#264653", "#2A9D8F", "#E9C46A", "#F4A261", "#E76F51"],
          },
        },
      ]}
      yAxis={[{ label: "Tổng theo từng thể loại game" }]}
      series={[{ dataKey: "total", label: "Số lượng game" }]}
      height={300}
    />
  );
}
