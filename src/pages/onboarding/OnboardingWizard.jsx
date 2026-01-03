import { useState } from "react";
import PageWrapper from "../../components/layout/PageWrapper";
import Card from "../../components/common/Card";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import { useToast } from "../../context/ToastContext";
import { UserPlus, Mail, Briefcase, FileText, CheckCircle, ArrowRight, ArrowLeft, ShieldCheck } from "lucide-react";
import { cn } from "../../utils/cn";

const OnboardingWizard = () => {
    const { addToast } = useToast();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        firstName: "", lastName: "", email: "", phone: "",
        department: "", role: "", joiningDate: "", salary: "",
        documents: []
    });

    const handleNext = () => setStep(prev => prev + 1);
    const handleBack = () => setStep(prev => prev - 1);
    
    const handleSubmit = () => {
        addToast(`Onboarding sequence initiated for ${formData.firstName}`, "success");
        setStep(1);
        setFormData({ firstName: "", lastName: "", email: "", phone: "", department: "", role: "", joiningDate: "", salary: "", documents: [] });
    };

    const steps = [
        { id: 1, title: "Personnel MetaData", icon: UserPlus },
        { id: 2, title: "Operational Role", icon: Briefcase },
        { id: 3, title: "Statutory Docs", icon: FileText },
        { id: 4, title: "Final Review", icon: ShieldCheck },
    ];

    return (
        <PageWrapper>
            <div className="mb-8 max-w-4xl mx-auto">
              <div className="flex items-center gap-2 mb-2 opacity-50">
                <UserPlus size={14} className="text-primary" />
                <span className="text-primary font-black tracking-[0.2em] text-[10px] uppercase">Service Induction</span>
              </div>
              <h1 className="text-4xl font-black text-primary tracking-tighter">Onboarding Wizard</h1>
              <p className="text-muted text-sm mt-1 font-medium leading-relaxed">System-guided protocol for enrolling new personnel into institutional frameworks.</p>
            </div>

            <div className="flex justify-between items-center mb-12 max-w-4xl mx-auto px-4">
                {steps.map((s, idx) => {
                    const Icon = s.icon;
                    const isActive = step >= s.id;
                    const isCurrent = step === s.id;
                    return (
                        <div key={s.id} className="flex flex-col items-center relative z-10 flex-1">
                            <div className={cn(
                                "w-10 h-10 rounded-lg flex items-center justify-center border transition-all duration-300",
                                isActive 
                                    ? "bg-primary border-primary text-white shadow-premium scale-110" 
                                    : "bg-white border-slate-200 text-slate-300"
                            )}>
                                <Icon size={18} />
                            </div>
                            <span className={cn(
                                "text-[9px] font-black uppercase tracking-widest mt-3 transition-colors",
                                isCurrent ? "text-primary" : "text-muted"
                            )}>{s.title}</span>
                            {idx !== steps.length - 1 && (
                                <div className={cn(
                                    "absolute top-5 left-[calc(50%+1.5rem)] w-[calc(100%-3rem)] h-px -z-10",
                                    step > s.id ? "bg-primary" : "bg-slate-100"
                                )}></div>
                            )}
                        </div>
                    )
                })}
            </div>

            <Card className="max-w-3xl mx-auto shadow-premium border-slate-200">
                {step === 1 && (
                    <div className="space-y-8 animate-in slide-in-from-right-2 fade-in duration-300">
                        <div>
                            <h2 className="text-xl font-bold text-primary tracking-tight">Institutional Meta-data</h2>
                            <p className="text-xs text-muted font-medium mt-1">Core identificatary details for the personnel record.</p>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                            <Input label="Family Name" value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} placeholder="e.g. Smith" />
                            <Input label="Given Name" value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} placeholder="e.g. John" />
                            <Input label="Personnel Email" type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="email@institutional.com" />
                            <Input label="Contact Identifier" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} placeholder="+1 (000) 000-0000" />
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="space-y-8 animate-in slide-in-from-right-2 fade-in duration-300">
                        <div>
                            <h2 className="text-xl font-bold text-primary tracking-tight">Operational Assignment</h2>
                            <p className="text-xs text-muted font-medium mt-1">Functional unit and structural hierarchy placement.</p>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                            <Input label="Assigned Unit" value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})} placeholder="e.g. Engineering" />
                            <Input label="Contractual Designation" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} placeholder="e.g. Lead Architect" />
                            <Input label="Commencement Date" type="date" value={formData.joiningDate} onChange={e => setFormData({...formData, joiningDate: e.target.value})} />
                            <Input label="Fiscal Remuneration (CTC)" type="number" value={formData.salary} onChange={e => setFormData({...formData, salary: e.target.value})} placeholder="Enter annual gross" />
                        </div>
                    </div>
                )}

                 {step === 3 && (
                    <div className="space-y-8 animate-in slide-in-from-right-2 fade-in duration-300">
                        <div>
                            <h2 className="text-xl font-bold text-primary tracking-tight">Statutory Documentation</h2>
                            <p className="text-xs text-muted font-medium mt-1">Regulatory compliance files and verification artifacts.</p>
                        </div>
                        <div className="border-2 border-dashed border-slate-200 rounded-lg p-12 text-center bg-slate-50 group hover:border-primary transition-colors cursor-pointer">
                            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mx-auto mb-4 border border-slate-100 shadow-subtle group-hover:border-primary transition-colors">
                                <FileText size={20} className="text-slate-300 group-hover:text-primary" />
                            </div>
                            <p className="text-xs font-bold text-primary">Transmit digital dossiers or drag-and-drop</p>
                            <p className="text-[10px] text-muted font-black uppercase tracking-widest mt-2">Resume, Offer Document, Identity Artifacts</p>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-lg border border-slate-100 flex items-center gap-3">
                            <CheckCircle size={16} className="text-success" />
                            <span className="text-xs font-bold text-primary uppercase tracking-tight">Automatic Offer Notarization Enacted</span>
                        </div>
                    </div>
                )}

                 {step === 4 && (
                    <div className="space-y-8 animate-in slide-in-from-right-2 fade-in duration-300">
                        <div>
                            <h2 className="text-xl font-bold text-primary tracking-tight">Final Verification</h2>
                            <p className="text-xs text-muted font-medium mt-1">Review pre-induction data before formal system persistence.</p>
                        </div>
                         <div className="bg-slate-50 border border-slate-100 p-6 rounded-lg space-y-4">
                            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                                <span className="text-[10px] font-black text-muted uppercase tracking-widest">Full Legal Identity</span>
                                <span className="text-sm font-bold text-primary">{formData.firstName} {formData.lastName}</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                                <span className="text-[10px] font-black text-muted uppercase tracking-widest">Institutional Email</span>
                                <span className="text-sm font-bold text-primary">{formData.email}</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                                <span className="text-[10px] font-black text-muted uppercase tracking-widest">Functional Unit</span>
                                <span className="text-sm font-bold text-primary">{formData.department}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-[10px] font-black text-muted uppercase tracking-widest">Commencement Date</span>
                                <span className="text-sm font-bold text-primary">{formData.joiningDate}</span>
                            </div>
                         </div>
                         <div className="flex items-center gap-3 text-[11px] text-muted font-medium bg-slate-50/50 p-4 border border-slate-100 rounded-lg italic">
                            <Mail size={16} className="text-primary opacity-40 shrink-0" />
                            <span>Induction protocol: A formal invitation dossier will be electronically transmitted to the personnel upon system confirmation.</span>
                         </div>
                    </div>
                )}

                <div className="flex justify-between mt-12 pt-8 border-t border-slate-100">
                    <Button variant="secondary" onClick={handleBack} disabled={step === 1} className="flex items-center gap-2">
                        <ArrowLeft size={16} /> Back
                    </Button>
                    <Button onClick={step === 4 ? handleSubmit : handleNext} className="flex items-center gap-2 px-8">
                        {step === 4 ? "Finalize Induction" : "Continue Sequence"} <ArrowRight size={16} />
                    </Button>
                </div>
            </Card>
        </PageWrapper>
    );
};

export default OnboardingWizard;
