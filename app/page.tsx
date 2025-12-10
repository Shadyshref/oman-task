"use client";

import { CalendarDays, StickyNote, School, Bot } from "lucide-react";
import { useState } from "react";
import Achievementlevels from "./components/Academic achievement standard+/Achievement levels(1.1)";
import Achievementinclassroom from "./components/Academic achievement standard+/Achievementinclassroom ";
import FairnesAchievment from "./components/Academic achievement standard+/FairnesAchievment";
import StandardOneForm from "./components/Academic achievement standard+/standerdOneForm";
import AchievementlevelsTime from "./components/Standard of academic progress/AchievementLevelsTime(1.2)";
import AcademicProgress from "./components/Standard of academic progress/AcademicProgress";
import StudentsWithSpecialNeeds from "./components/Standard of academic progress/StudentsWithSpecialNeeds";
import StandardTowForm from "./components/Standard of academic progress/StudentTowForm";
import SelfLearningSkills from "./components/Learning Skills Standard/SelfLearningSkills";
import CooperativeLearningSkills from "./components/Learning Skills Standard/CooperativeLearningSkills";
import HighrOrderSkills from "./components/Learning Skills Standard/HighrOrderSkills";
import ApplyingLearningInLife from "./components/Learning Skills Standard/ApplyingLearningInLife";
import DigitalSkills from "./components/Learning Skills Standard/DigitalSkills";
import ReadingCulture from "./components/Learning Skills Standard/ReadingCulture";
import StudentThreeForm from "./components/Learning Skills Standard/StudentThreeForm";
import FinalSection from "./components/FinalSection";
import Footer from "./components/Footer";

export default function Home() {
  interface FormData {
    school: string;
    date: string;
  }

  const [formData, setFormData] = useState<FormData>({
    school: "",
    date: new Date().toISOString().split("T")[0],
  });

  const schools = [
    "الوسطى للتعليم الأساسي",
    "هيما للتعليم الأساسي",
    "أبو مضابي للتعليم الأساسي",
    "المعارف للتعليم الأساسي",
    "ريما للتعليم الأساسي",
    "الغبرة الجنوبية للتعليم الأساسي",
    "هيتام للتعليم الأساسي",
    "الشموخ للتعليم الأساسي",
    "الكحل للتعليم الأساسي",
    "الخضراء للتعليم الأساسي",
    "اللكبي للتعليم الأساسي",
    "صوقرة للتعليم الأساسي",
    "بحر العرب للتعليم الأساسي",
    "الدقم للتعليم الأساسي",
    "ظهر للتعليم الأساسي",
    "رأس مدركة للتعليم الأساسي",
    "مسيرة الخير للتعليم الأساسي",
    "صراب للتعليم الأساسي",
    "محوت للتعليم الأساسي",
    "حج للتعليم الأساسي",
    "11 يناير للتعليم الأساسي",
    "النور للتعليم الأساسي",
    "خلوف للتعليم الأساسي",
    "قلعة العلم للتعليم الأساسي",
    "الجوبة للتعليم الأساسي",
    "مديرة للتعليم الأساسي",
    "وادي السيل للتعليم الأساسي",
  ];

  return (
    <main
      className="min-h-screen flex justify-center items-start p-6"
      style={{ backgroundColor: "var(--color-background)" }}
    >
      <div
        className="w-full max-w-6xl min-h-screen shadow-xl rounded-2xl p-6"
        style={{
          backgroundColor: "var(--color-card)",
          borderColor: "var(--color-text)",
        }}
      >
        <div className="max-w-4xl mx-auto">
          <div
            className="rounded-2xl p-8 mb-6 shadow-lg"
            style={{ backgroundColor: "var(--color-header)", color: "white" }}
          >
            <h1 className="text-3xl font-bold text-center mb-2 flex items-center justify-center gap-2">
              <StickyNote
                className="w-8 h-8"
                style={{ color: "var(--color-background)" }}
              />
              نموذج تقرير مجال الإنجاز الدراسي
            </h1>
            <p
              className="text-center"
              style={{ color: "var(--color-background + 80%)" }}
            >
              مبادرة: معيار الرقمية — رقمنة مرفقات فرق الإشراف التربوي بمحافظة
              الوسطى
            </p>
          </div>

          <div
            className="text-center p-6 rounded-2xl text-2xl font-bold h-[80px]"
            style={{ backgroundColor: "var(--color-header)", color: "white" }}
          >
            <h2>البيانات الأساسية</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 mt-8 gap-4 mb-6">
            <div>
              <label
                className="block font-bold mb-2 flex items-center gap-2"
                style={{ color: "var(--color-text)" }}
              >
                <CalendarDays
                  size={30}
                  style={{ color: "var(--color-text)" }}
                />
                التاريخ
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
                className="w-full p-3 rounded-lg"
                style={{ border: `1px solid var(--color-text)` }}
              />
            </div>

            <div>
              <label
                className="block font-bold mb-2 flex items-center gap-2"
                style={{ color: "var(--color-text)" }}
              >
                <School size={30} style={{ color: "var(--color-text)" }} />
                المدرسة
              </label>
              <select
                value={formData.school}
                onChange={(e) =>
                  setFormData({ ...formData, school: e.target.value })
                }
                className="w-full p-3 rounded-lg"
                style={{ border: `1px solid var(--color-text)` }}
              >
                <option value="">اختر المدرسة</option>
                {schools.map((school, idx) => (
                  <option key={idx} value={school}>
                    {school}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
        <div
          className="text-center p-6 rounded-2xl h-[80px] max-w-4xl m-auto font-bold 
                text-[12px] sm:text-[14px] md:text-[16px] lg:text-2xl"
          style={{ backgroundColor: "var(--color-header)", color: "white" }}
        >
          <h3>معيار التحصيل الدراسى</h3>
        </div>
        {/*Academic achievement standard+  */}
        <Achievementlevels />
        <Achievementinclassroom />
        <FairnesAchievment />
        <StandardOneForm />
        {/* ################ */}
        {/*Standard of academic progress*/}
        <div
          className="text-center p-6 rounded-2xl h-[80px] max-w-4xl m-auto font-bold 
                text-[12px] sm:text-[14px] md:text-[16px] lg:text-2xl"
          style={{ backgroundColor: "var(--color-header)", color: "white" }}
        >
          <h3>معيار التقدم الدراسى</h3>
        </div>
        <AchievementlevelsTime />
        <AcademicProgress />
        <StudentsWithSpecialNeeds />
        <StandardTowForm />
        {/* ######################### */}
        {/* Learning Skills Standard */}
        <div
          className="text-center p-6 rounded-2xl h-[80px] max-w-4xl m-auto font-bold 
                text-[12px] sm:text-[14px] md:text-[16px] lg:text-2xl"
          style={{ backgroundColor: "var(--color-header)", color: "white" }}
        >
          <h3>معيار مهارات التعلم</h3>
        </div>
        <SelfLearningSkills />
        <CooperativeLearningSkills />
        <HighrOrderSkills />
        <ApplyingLearningInLife />
        <DigitalSkills />
        <ReadingCulture />
        <StudentThreeForm />
        {/* ################ */}
        <div
          className="text-center p-6 rounded-2xl h-[80px] max-w-4xl m-auto font-bold 
                text-[12px] sm:text-[14px] md:text-[16px] lg:text-2xl"
          style={{ backgroundColor: "var(--color-header)", color: "white" }}
        >
          <h3>التوصيات</h3>
        </div>
        <FinalSection/>
       <Footer/>
      </div>
      
    </main>
  );
}
