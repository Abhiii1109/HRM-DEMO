import { useAuth } from "../../context/AuthContext";
import PageWrapper from "../../components/layout/PageWrapper";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import AttendanceChart from "../../components/charts/AttendanceChart";
import LeaveChart from "../../components/charts/LeaveChart";
import TrendChart from "../../components/charts/TrendChart";
import { Clock, Calendar, FileText, Activity, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import clsx from "clsx";

const EmployeeDashboard = () => {
  const { user, logout } = useAuth();

  const stats = [
    { title: "Attendance", value: "95%", icon: Clock, color: "text-blue-600", bg: "bg-blue-50" },
    { title: "Pending Leaves", value: "2", icon: Calendar, color: "text-orange-600", bg: "bg-orange-50" },
    { title: "Payslips", value: "12", icon: FileText, color: "text-green-600", bg: "bg-green-50" },
  ];

  // Dummy Data for Charts
  const attendanceData = [
    { name: "Mon", present: 8, absent: 0, late: 0 },
    { name: "Tue", present: 7, absent: 0, late: 1 },
    { name: "Wed", present: 8, absent: 0, late: 0 },
    { name: "Thu", present: 6, absent: 1, late: 1 },
    { name: "Fri", present: 8, absent: 0, late: 0 },
  ];

  const trendData = [
    { name: "W1", value: 90 },
    { name: "W2", value: 95 },
    { name: "W3", value: 85 },
    { name: "W4", value: 98 },
  ];

  const leaveData = [
    { name: "Paid", value: 12 },
    { name: "Sick", value: 5 },
    { name: "Casual", value: 3 },
  ];

  return (
    <PageWrapper>
      <div className="mb-8">
        <h1 className="text-3xl font-black text-primary tracking-tighter">Your Workspace</h1>
        <p className="text-muted text-sm mt-1">Monitor your personal progress and workforce status.</p>
        <div className="h-px bg-slate-100 my-6"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <Card className="flex flex-col items-center text-center group">
            <div className="relative mb-4">
              <img
                src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name}&background=0f172a&color=fff`}
                alt={user?.name}
                className="w-20 h-20 rounded-xl object-cover border border-slate-200 shadow-premium transition-transform group-hover:scale-105"
              />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-success rounded-full ring-4 ring-white"></div>
            </div>
            <h2 className="text-lg font-bold text-primary">{user?.name}</h2>
            <p className="text-muted text-xs font-medium uppercase tracking-wider mt-0.5">{user?.designation}</p>
            
            <div className="mt-8 w-full">
              <Link to="/employee/profile" className="block w-full">
                <Button variant="outline" className="w-full text-xs font-bold">Manage Personal Profile</Button>
              </Link>
            </div>
          </Card>

          <Card title="Leave Utilization" subtitle="Annual allocation vs Consumption">
             <div className="h-[200px]">
                <LeaveChart data={leaveData} />
             </div>
             <div className="mt-4 pt-4 border-t border-slate-50 grid grid-cols-2 gap-2 text-[10px] font-bold uppercase tracking-widest text-muted">
                <div>Allocated: 24</div>
                <div className="text-right">Used: 20</div>
             </div>
          </Card>
        </div>

        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-subtle flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-l-4 border-l-primary">
            <div>
              <h2 className="text-lg font-bold text-primary">Good Morning, {user?.name.split(' ')[0]}</h2>
              <p className="text-muted text-xs mt-1">There are no urgent action items for you today.</p>
            </div>
            <Link to="/employee/attendance">
              <Button className="whitespace-nowrap">Clock In System</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <Card key={idx} className="group hover:border-primary transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={clsx("p-2.5 rounded-lg border transition-colors", 
                      stat.title === "Attendance" ? "bg-slate-50 border-slate-100 text-primary group-hover:bg-primary group-hover:text-white" :
                      stat.title === "Pending Leaves" ? "bg-amber-50 border-amber-100 text-amber-600 group-hover:bg-warning group-hover:text-white" :
                      "bg-emerald-50 border-emerald-100 text-emerald-600 group-hover:bg-success group-hover:text-white"
                    )}>
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-muted uppercase tracking-widest leading-none mb-1">{stat.title}</p>
                      <p className="text-xl font-bold text-primary">{stat.value}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card title="Weekly Productivity" subtitle="Projected work consistency breakdown">
              <AttendanceChart data={attendanceData} />
            </Card>
            <Card title="Growth Metric" subtitle="Performance health index trend">
               <TrendChart variant="line" data={trendData} dataKey="value" name="Engagement" />
            </Card>
          </div>

          <Card title="System Activity Log" subtitle="Real-time updates from HR management system">
            <div className="space-y-4">
              <div className="flex items-start gap-4 pb-4 border-b border-slate-50 last:border-0 last:pb-0">
                <div className="w-8 h-8 rounded-lg bg-slate-50 text-slate-400 flex items-center justify-center shrink-0 border border-slate-100">
                  <Activity size={14} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-primary truncate">Logged In Successfully</p>
                  <p className="text-xs text-muted">Authentication verified from Session #4920</p>
                  <p className="text-[10px] text-slate-300 font-bold uppercase mt-1">Today • 09:00 AM</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-lg bg-slate-50 text-slate-400 flex items-center justify-center shrink-0 border border-slate-100">
                  <FileText size={14} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-primary truncate">October Payslip Released</p>
                  <p className="text-xs text-muted">A new document is available in your digital vault.</p>
                  <p className="text-[10px] text-slate-300 font-bold uppercase mt-1">2 Days Ago</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </PageWrapper>
  );
};

export default EmployeeDashboard;
