import { useState } from "react";
import PageWrapper from "../../components/layout/PageWrapper";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import Badge from "../../components/common/Badge";
import AttendanceChart from "../../components/charts/AttendanceChart";
import DepartmentChart from "../../components/charts/DepartmentChart";
import WorkdayTimeline from "../../components/timeline/WorkdayTimeline";
import { ATTENDANCE } from "../../data/dummyData";
import { useAuth } from "../../context/AuthContext";
import { Clock, CheckCircle, AlertCircle, Calendar as CalendarIcon, MapPin, Sparkles, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import clsx from "clsx";

const EmployeeAttendance = () => {
  const { user } = useAuth();
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [shift, setShift] = useState("Morning");
  
  const myAttendance = ATTENDANCE.filter(a => a.employeeId === user?.id);

  const handleCheckIn = () => setIsCheckedIn(true);
  const handleCheckOut = () => setIsCheckedIn(false);

  const weeklyAttendance = [
    { name: "Mon", present: 8, absent: 0, late: 0 },
    { name: "Tue", present: 8, absent: 0, late: 0 },
    { name: "Wed", present: 7, absent: 0, late: 1 },
    { name: "Thu", present: 6, absent: 1, late: 1 },
    { name: "Fri", present: 8, absent: 0, late: 0 },
  ];

  const timelinessData = [
    { name: "Week 1", onTime: 5, late: 0 },
    { name: "Week 2", onTime: 4, late: 1 },
    { name: "Week 3", onTime: 3, late: 2 },
    { name: "Week 4", onTime: 5, late: 0 },
  ];

  return (
    <PageWrapper>
      <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-primary tracking-tighter">Attendance Register</h1>
          <p className="text-muted text-sm mt-1">Clock your daily hours and monitor timeliness metrics.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative group">
            <button className="flex items-center gap-3 px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm font-bold text-primary hover:border-primary transition-all shadow-subtle group">
              <Clock className="w-4 h-4 text-slate-400 group-hover:text-primary" />
              <span>{shift} Shift</span>
              <ChevronDown className="w-4 h-4 text-slate-300" />
            </button>
          </div>
          <div className="bg-white p-1 rounded-lg border border-slate-200 shadow-subtle flex items-center gap-4 pl-4 grow sm:grow-0">
            <div className="hidden sm:block">
              <p className="text-[10px] text-muted uppercase font-black tracking-widest">Server Time</p>
              <p className="text-xs font-bold text-primary">09:15 AM</p>
            </div>
            {isCheckedIn ? (
              <Button variant="danger" onClick={handleCheckOut} className="h-10">Clock Out</Button>
            ) : (
              <Button onClick={handleCheckIn} className="h-10">Clock In</Button>
            )}
          </div>
        </div>
      </div>

      <div className="h-px bg-slate-100 mb-8"></div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
        <div className="lg:col-span-3 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <Card className="border-l-4 border-l-emerald-500">
                <div className="flex items-center gap-4">
                    <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg border border-emerald-100"><CheckCircle size={18}/></div>
                    <div>
                        <p className="text-muted text-[10px] font-black uppercase tracking-widest leading-none mb-1">Attendance Score</p>
                        <p className="text-2xl font-bold text-primary tracking-tight">98%</p>
                    </div>
                </div>
             </Card>
             <Card className="border-l-4 border-l-primary">
                <div className="flex items-center gap-4">
                    <div className="p-2 bg-slate-50 text-primary rounded-lg border border-slate-100"><Sparkles size={18}/></div>
                    <div>
                        <p className="text-muted text-[10px] font-black uppercase tracking-widest leading-none mb-1">Consistency Index</p>
                        <p className="text-2xl font-bold text-primary tracking-tight">Stable</p>
                    </div>
                </div>
             </Card>
             <Card className="border-l-4 border-l-amber-500">
                <div className="flex items-center gap-4">
                    <div className="p-2 bg-amber-50 text-amber-600 rounded-lg border border-amber-100"><MapPin size={18}/></div>
                    <div>
                        <p className="text-muted text-[10px] font-black uppercase tracking-widest leading-none mb-1">Last Logged Base</p>
                        <p className="text-2xl font-bold text-primary tracking-tight">HQ-MUM</p>
                    </div>
                </div>
             </Card>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card title="Workload Distribution" subtitle="Hours worked (Approved vs Adjustments)">
                <div className="h-[250px]">
                    <AttendanceChart data={weeklyAttendance} metrics={['present', 'late']} />
                </div>
            </Card>
            <Card title="Timeliness Overview" subtitle="On-time arrival consistency per cycle">
                <div className="h-[250px]">
                    <DepartmentChart data={timelinessData} keys={['onTime', 'late']} />
                </div>
            </Card>
          </div>
        </div>

        <Card title="Activity Timeline" subtitle="Live workday progression" className="lg:col-span-1">
          <WorkdayTimeline />
        </Card>
      </div>

      <Card title="Attendance Logs" subtitle="Historical clock-in records for current billing cycle">
        <div className="overflow-hidden rounded-lg border border-slate-200 mt-2">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] text-muted font-bold uppercase tracking-widest">
                <th className="py-4 px-6">Date</th>
                <th className="py-4 px-6">Initial Clock-In</th>
                <th className="py-4 px-6">Final Clock-Out</th>
                <th className="py-4 px-6">Total Utilization</th>
                <th className="py-4 px-6 text-right">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {myAttendance.length > 0 ? (
                myAttendance.map((record, i) => (
                  <tr key={record.id} className={clsx("hover:bg-slate-50/50 transition-colors", i % 2 !== 0 && "bg-slate-50/20")}>
                    <td className="py-4 px-6 text-sm text-primary font-bold">{record.date}</td>
                    <td className="py-4 px-6 text-sm text-muted font-mono">{record.checkIn}</td>
                    <td className="py-4 px-6 text-sm text-muted font-mono">{record.checkOut}</td>
                    <td className="py-4 px-6 text-sm text-primary font-bold">08h 15m</td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-4">
                        <Badge variant={record.status === "Present" ? "success" : record.status === "Absent" ? "danger" : "warning"}>
                          {record.status}
                        </Badge>
                        <button className="text-[10px] font-black text-primary hover:underline uppercase tracking-widest opacity-50 hover:opacity-100 transition-opacity">Adjust</button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                  <tr>
                      <td colSpan="5" className="py-12 text-center text-muted italic">No attendance records found.</td>
                  </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </PageWrapper>
  );
};

export default EmployeeAttendance;
