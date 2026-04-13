import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { SKILLS } from "../data/data";
import "./Skills.css";

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="skills-inner">
        <p className="section-tag">Skills</p>
        <h2 className="section-title">What I Know</h2>

        <div className="skills-chart">
          <ResponsiveContainer width="100%" height={340}>
            <BarChart
              data={SKILLS}
              margin={{ top: 10, right: 20, left: 0, bottom: 10 }}
              barSize={36}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e8e8e4" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fontFamily: "DM Sans", fontSize: 13, fill: "#888" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fontFamily: "DM Sans", fontSize: 12, fill: "#bbb" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${v}%`}
              />
              <Tooltip
                cursor={{ fill: "#f0f0eb" }}
                contentStyle={{
                  background: "#fff",
                  border: "1px solid #e8e8e4",
                  borderRadius: "8px",
                  fontFamily: "DM Sans",
                  fontSize: "0.85rem",
                }}
                formatter={(value) => [`${value}%`, "Level"]}
              />
              <Bar dataKey="level" fill="#1a1a1a" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}