import { BarChart } from "@mui/x-charts/BarChart";

export function RatingChart({ games }: { games: any }) {
  const dataRatingGames = games
    .map((g: any) => ({
      nameGames: g.title,
      avgRating:
        g.rating.reduce((total: number, index: any) => total + index, 0) /
        g.rating.length,
    }))
    .sort((a: any, b: any) => b.avgRating - a.avgRating);
  return (
    <BarChart
      dataset={dataRatingGames}
      yAxis={[{ scaleType: "band", dataKey: "nameGames", width: 200 }]}
      xAxis={[{ min: 1, max: 5, label: "Điểm đánh giá trung bình" }]}
      series={[
        {
          dataKey: "avgRating",
          label: "Đánh giá trung bình",
          color: "#F9A825",
        },
      ]}
      layout="horizontal"
      height={300}
    />
  );
}
