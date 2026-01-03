import { useState } from "react";
import PageWrapper from "../../components/layout/PageWrapper";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import Badge from "../../components/common/Badge";
import Modal from "../../components/common/Modal";
import LeaveChart from "../../components/charts/LeaveChart";
import TrendChart from "../../components/charts/TrendChart";
import { LEAVES } from "../../data/dummyData";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { Plus, BarChart2, Users, Search, AlertTriangle, Calendar as CalendarIcon, Info, ArrowUpRight } from "lucide-react";
import { differenceInBusinessDays, parseISO, format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../../utils/cn";

const EmployeeLeave = () => {
  const { user } = useAuth();
  const { addToast } = useToast();
  const [leaves, setLeaves] = useState(LEAVES.filter(l => l.employeeId === (user?.id || 1)));
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newLeave, setNewLeave] = useState({ type: "Paid Leave", from: "", to: "", remarks: "", isHalfDay: false });

  const leaveDistribution = [
    { name: "Paid", value: 12 },
    { name: "Sick", value: 5 },
    { name: "Casual", value: 3 },
    { name: "Unpaid", value: 0 },
  ];

  const leaveTrend = [
    { name: "Jan", value: 1 },
    { name: "Feb", value: 0 },
    { name: "Mar", value: 3 },
    { name: "Apr", value: 2 },
    { name: "May", value: 1 },
    { name: "Jun", value: 4 },
  ];

  const handleApply = (e) => {
    e.preventDefault();
    if (new Date(newLeave.from) > new Date(newLeave.to) && !newLeave.isHalfDay) {
        addToast("End date cannot be before start date", "error");
        return;
    }

    const leaveRequest = {
      id: leaves.length + 1,
      employeeId: user?.id,
      ...newLeave,
      to: newLeave.isHalfDay ? newLeave.from : newLeave.to,
      status: "Pending",
      appliedOn: new Date().toISOString().split('T')[0]
    };

    setLeaves([leaveRequest, ...leaves]);
    setIsModalOpen(false);
    setNewLeave({ type: "Paid Leave", from: "", to: "", remarks: "", isHalfDay: false });
    addToast("Leave request submitted successfully", "success");
  };

  const handleCancel = (id) => {
      if(window.confirm("Are you sure you want to cancel this request?")) {
          setLeaves(leaves.map(l => l.id === id ? { ...l, status: "Cancelled" } : l));
          addToast("Leave request cancelled", "info");
      }
  }

  const calculateDays = (from, to, isHalf) => {
      if(isHalf) return 0.5;
      if(!from || !to) return 0;
      const days = differenceInBusinessDays(parseISO(to), parseISO(from)) + 1;
      return Math.max(0, days);
  }

  return (
    <PageWrapper>
      <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-primary tracking-tighter">Time Off Center</h1>
          <p className="text-muted text-sm mt-1">Submit leave requests and track your annual allocation.</p>
        </div>
        <Button 
            className="flex items-center gap-2" 
            onClick={() => setIsModalOpen(true)}
        >
          <Plus size={18} /> Request Time Off
        </Button>
      </div>

      <div className="h-px bg-slate-100 mb-8"></div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: "Annual Leave", value: "12 / 18", color: "border-l-primary" },
          { label: "Medical Leave", value: "5 / 7", color: "border-l-error" },
          { label: "Personal Leave", value: "3 / 5", color: "border-l-warning" },
          { label: "Carry Forward", value: "5 Days", color: "border-l-success" },
        ].map((stat, i) => (
          <Card key={i} className={cn("border-l-4", stat.color)}>
            <p className="text-muted text-[10px] font-black uppercase tracking-widest leading-none mb-2">{stat.label}</p>
            <p className="text-2xl font-bold text-primary tracking-tight">{stat.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 space-y-6">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card title="Consumption Trend" subtitle="Monthly utilization of business days">
                  <div className="h-[200px]">
                    <TrendChart variant="area" data={leaveTrend} dataKey="value" name="Leaves Used" />
                  </div>
              </Card>
              <Card title="Distribution" subtitle="Breakdown of allocation types used">
                  <div className="h-[200px]">
                    <LeaveChart data={leaveDistribution} />
                  </div>
              </Card>
           </div>
        </div>

        <Card title="Team Insight" subtitle="Collaborators unavailable this period">
          <div className="space-y-4">
            {[
              { name: "Rahul Verma", role: "Manager", status: "On Leave", avatar: "1" },
              { name: "Sanya Gupta", role: "Designer", status: "Half Day", avatar: "2" },
              { name: "Amit Kumar", role: "Developer", status: "WFH", avatar: "3" },
            ].map((member, i) => (
              <div key={i} className="flex items-center gap-4 p-3 rounded-lg border border-transparent hover:border-slate-100 hover:bg-slate-50 transition-colors">
                <img src={`https://i.pravatar.cc/150?u=${member.avatar}`} className="w-8 h-8 rounded-lg" alt="" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-primary truncate">{member.name}</h4>
                  <p className="text-[10px] text-muted font-bold uppercase">{member.role}</p>
                </div>
                <Badge variant={member.status === "On Leave" ? "danger" : member.status === "Half Day" ? "warning" : "info"}>
                  {member.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card title="Request Ledger" subtitle="Formal log of all submitted time-off documentation">
        <div className="overflow-hidden rounded-lg border border-slate-200 mt-2">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] text-muted font-bold uppercase tracking-widest">
                <th className="py-4 px-6">Leave Variant</th>
                <th className="py-4 px-6">Date Range</th>
                <th className="py-4 px-6">Quantity</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Reference</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {leaves.length === 0 ? (
                  <tr>
                      <td colSpan="5" className="py-12 text-center text-muted italic">No leave history found</td>
                  </tr>
              ) : leaves.map((leave, i) => (
                <tr key={leave.id} className={cn("hover:bg-slate-50/50 transition-colors", i % 2 !== 0 && "bg-slate-50/20")}>
                  <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                          <span className="text-sm font-bold text-primary">{leave.type}</span>
                          {leave.isHalfDay && <Badge variant="info">Half Day</Badge>}
                      </div>
                  </td>
                  <td className="py-4 px-6 text-sm text-muted font-mono">
                      {leave.from} {leave.from !== leave.to && `— ${leave.to}`}
                  </td>
                  <td className="py-4 px-6 text-sm font-bold text-primary">
                      {calculateDays(leave.from, leave.to, leave.isHalfDay)} Days
                  </td>
                  <td className="py-4 px-6">
                    <Badge variant={leave.status === "Approved" ? "success" : leave.status === "Rejected" ? "danger" : leave.status === "Cancelled" ? "default" : "warning"}>
                      {leave.status}
                    </Badge>
                  </td>
                  <td className="py-4 px-6 text-right">
                      {leave.status === "Pending" ? (
                          <button 
                            className="text-[10px] font-black text-error hover:underline uppercase tracking-widest"
                            onClick={() => handleCancel(leave.id)}
                          >
                               Void Request
                          </button>
                      ) : (
                        <span className="text-[10px] font-black text-muted uppercase tracking-widest opacity-30">Archive</span>
                      )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Formal Leave Request">
        <form onSubmit={handleApply} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[11px] font-black text-muted uppercase tracking-widest">Type of Documentation</label>
            <select
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm font-bold text-primary outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 transition-all"
                value={newLeave.type}
                onChange={(e) => setNewLeave({...newLeave, type: e.target.value})}
            >
                <option value="Paid Leave">Annual Leave (AL)</option>
                <option value="Sick Leave">Medical Certificate (MC)</option>
                <option value="Casual Leave">Personal Leave (PL)</option>
                <option value="Unpaid Leave">Unpaid Absence (UA)</option>
            </select>
          </div>

          <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg border border-slate-100">
              <input 
                type="checkbox" 
                id="halfDay" 
                checked={newLeave.isHalfDay} 
                onChange={(e) => setNewLeave({...newLeave, isHalfDay: e.target.checked})}
                className="w-4 h-4 rounded-md border-slate-300 text-primary focus:ring-primary"
              />
              <label htmlFor="halfDay" className="text-xs font-bold text-primary cursor-pointer">Register as Partial (Half) Day Absence</label>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input 
                label={newLeave.isHalfDay ? "Selected Date" : "Commencement"} 
                type="date" 
                value={newLeave.from} 
                onChange={(e) => setNewLeave({...newLeave, from: e.target.value})}
                required 
            />
            {!newLeave.isHalfDay && (
                <Input 
                    label="Conclusion" 
                    type="date" 
                    value={newLeave.to} 
                    onChange={(e) => setNewLeave({...newLeave, to: e.target.value})}
                    required 
                />
            )}
          </div>
          
          <div className="space-y-2">
            <label className="text-[11px] font-black text-muted uppercase tracking-widest">Administrative Remarks</label>
            <textarea
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm font-medium text-primary outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 transition-all min-h-[100px]"
                value={newLeave.remarks}
                onChange={(e) => setNewLeave({...newLeave, remarks: e.target.value})}
                placeholder="Declare reasoning for formal record..."
            ></textarea>
          </div>

          {(newLeave.from && (newLeave.to || newLeave.isHalfDay)) && (
            <div className="space-y-3">
              <div className="p-4 bg-slate-900 rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <CalendarIcon className="w-5 h-5 text-slate-400" />
                    <div>
                      <span className="block text-[10px] text-slate-500 font-black uppercase tracking-widest">Calculated Tenacity</span>
                      <span className="text-sm font-bold text-white">
                        {calculateDays(newLeave.from, newLeave.isHalfDay ? newLeave.from : newLeave.to, newLeave.isHalfDay)} Formal Workdays
                      </span>
                    </div>
                  </div>
              </div>

              <div className="p-4 bg-warning-soft rounded-lg border border-amber-100">
                <div className="flex gap-3">
                  <AlertTriangle className="w-5 h-5 text-warning shrink-0" />
                  <div>
                    <h5 className="text-[11px] font-black text-warning-foreground uppercase tracking-widest">Impact Assessment</h5>
                    <p className="text-[11px] text-warning-foreground mt-1 leading-tight opacity-70">
                      Synchronized leave detected within your department. Ensure handover documentation is finalized before commencement.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="pt-4 flex justify-end gap-3">
             <Button variant="secondary" type="button" onClick={() => setIsModalOpen(false)}>Discard</Button>
             <Button type="submit">Validate & Submit</Button>
          </div>
        </form>
      </Modal>
    </PageWrapper>
  );
};

export default EmployeeLeave;
