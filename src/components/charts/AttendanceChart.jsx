import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const AttendanceChart = ({ data, metrics = ["present"], layout = "horizontal" }) => {
  const colorMap = {
    present: "#3b82f6", // Blue
    late: "#f59e0b",    // Amber
    absent: "#dc2626",  // Red
    onTime: "#3b82f6",  // Blue
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white px-3 py-2 rounded-lg shadow-lg border border-border">
          <p className="text-sm font-semibold text-foreground mb-1">{payload[0].payload.name}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm font-medium" style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart 
        data={data} 
        layout={layout}
        margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
        {layout === "horizontal" ? (
          <>
            <XAxis 
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#475569', fontSize: 12 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#475569', fontSize: 12 }}
            />
          </>
        ) : (
          <>
            <XAxis 
              type="number"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#475569', fontSize: 12 }}
            />
            <YAxis 
              type="category" 
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#475569', fontSize: 12 }}
            />
          </>
        )}
        <Tooltip content={<CustomTooltip />} />
        {metrics.map((metric) => (
          <Bar
            key={metric}
            dataKey={metric}
            fill={colorMap[metric] || "#4f46e5"}
            radius={layout === "horizontal" ? [6, 6, 0, 0] : [0, 6, 6, 0]}
            barSize={layout === "horizontal" ? 40 : 20}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
};

export default AttendanceChart;
