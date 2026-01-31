// src/app/components/webx/Skills.tsx

"use client";

import { useState } from "react";
import clsx from "clsx";
import {
  // React Icons - DevIcons for technology logos
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiMongodb,
  SiFirebase,
//   SiAmazonaws,
  SiGooglecloud,
  SiGit,
  SiRazorpay,
  SiStripe,
  SiDocker,
} from "react-icons/si";

import {
  FaWhatsapp,
  FaFileSignature,
  FaLock,
  FaServer,
  FaCloud,
  FaCreditCard,
  FaIdCard,
} from "react-icons/fa";

import { Globe } from "lucide-react";

type Skill = {
  name: string;
  icon: any;
  years: number;
  category: string;
  color?: string; // Brand color for each technology
};

type Category = {
  id: string;
  label: string;
  description: string;
};

const skills: Skill[] = [
  // Frontend
  { 
    name: "React.js", 
    icon: SiReact, 
    years: 5, 
    category: "frontend",
    color: "#61DAFB"
  },
  { 
    name: "Next.js", 
    icon: SiNextdotjs, 
    years: 4, 
    category: "frontend",
    color: "#000000"
  },
  { 
    name: "TypeScript", 
    icon: SiTypescript, 
    years: 4, 
    category: "frontend",
    color: "#3178C6"
  },
  { 
    name: "JavaScript", 
    icon: SiJavascript, 
    years: 5, 
    category: "frontend",
    color: "#F7DF1E"
  },
  { 
    name: "Tailwind CSS", 
    icon: SiTailwindcss, 
    years: 3, 
    category: "frontend",
    color: "#06B6D4"
  },
  { 
    name: "Bootstrap 5", 
    icon: SiBootstrap, 
    years: 4, 
    category: "frontend",
    color: "#7952B3"
  },

  // Backend
  { 
    name: "Node.js", 
    icon: SiNodedotjs, 
    years: 5, 
    category: "backend",
    color: "#339933"
  },
  { 
    name: "Express.js", 
    icon: SiExpress, 
    years: 5, 
    category: "backend",
    color: "#000000"
  },
  { 
    name: "Python", 
    icon: SiPython, 
    years: 3, 
    category: "backend",
    color: "#3776AB"
  },

  // Database
  { 
    name: "MongoDB", 
    icon: SiMongodb, 
    years: 5, 
    category: "database",
    color: "#47A248"
  },
  { 
    name: "Firebase", 
    icon: SiFirebase, 
    years: 3, 
    category: "database",
    color: "#FFCA28"
  },

  // Integrations
  { 
    name: "Payment Gateway", 
    icon: FaCreditCard, 
    years: 3, 
    category: "integrations",
    color: "#6366F1"
  },
  { 
    name: "Digilocker", 
    icon: FaIdCard, 
    years: 3, 
    category: "integrations",
    color: "#EC4899"
  },
  { 
    name: "E-Signature", 
    icon: FaFileSignature, 
    years: 3, 
    category: "integrations",
    color: "#8B5CF6"
  },
  { 
    name: "WhatsApp API", 
    icon: FaWhatsapp, 
    years: 3, 
    category: "integrations",
    color: "#25D366"
  },
  { 
    name: "OAuth", 
    icon: FaLock, 
    years: 3, 
    category: "integrations",
    color: "#F59E0B"
  },

  // Cloud
  { 
    name: "AWS", 
    icon: SiGooglecloud, 
    years: 4, 
    category: "cloud",
    color: "#FF9900"
  },
  { 
    name: "Google Cloud", 
    icon: SiGooglecloud, 
    years: 2, 
    category: "cloud",
    color: "#4285F4"
  },
  { 
    name: "Serverless", 
    icon: FaServer, 
    years: 4, 
    category: "cloud",
    color: "#10B981"
  },

  // Tools
  { 
    name: "Git", 
    icon: SiGit, 
    years: 5, 
    category: "tools",
    color: "#F05032"
  },
  { 
    name: "Docker", 
    icon: SiDocker, 
    years: 3, 
    category: "tools",
    color: "#2496ED"
  },
];

const categories: Category[] = [
  { id: "all", label: "All Skills", description: "Complete Technology Stack" },
  { id: "frontend", label: "Frontend", description: "UI/UX Development" },
  { id: "backend", label: "Backend", description: "Server & APIs" },
  { id: "database", label: "Database", description: "Data Management" },
  { id: "cloud", label: "Cloud", description: "Infrastructure" },
  { id: "integrations", label: "Integrations", description: "Third-party Services" },
  { id: "tools", label: "Tools", description: "Development Tools" },
];

export default function SkillsShowcase() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills =
    activeCategory === "all"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  return (
    <section className="py-24 bg-white dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-center text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Skills & Technologies
          </h2>
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Specialized in building modern web applications with 5+ years of professional experience
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={clsx(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-gray-900 dark:bg-white text-white dark:text-gray-900"
                    : "bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800"
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredSkills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <div
                key={`${skill.name}-${index}`}
                className={clsx(
                  "group relative p-5 rounded-xl",
                  "bg-gray-50 dark:bg-gray-900",
                  "border border-gray-200 dark:border-gray-800",
                  "hover:border-gray-300 dark:hover:border-gray-700",
                  "hover:shadow-lg dark:hover:shadow-gray-950/50",
                  "transition-all duration-300"
                )}
              >
                <div className="flex flex-col items-center text-center">
                  {/* Technology Icon */}
                  <div 
                    className="w-16 h-16 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                    style={{
                      backgroundColor: `${skill.color}15`,
                    }}
                  >
                    <Icon 
                      className="w-8 h-8" 
                      style={{ color: skill.color }}
                    />
                  </div>

                  {/* Skill Name */}
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-2">
                    {skill.name}
                  </h3>

                  {/* Years Experience */}
                  <p className="text-xs text-gray-500 dark:text-gray-500">
                    {skill.years}+ years
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredSkills.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 dark:text-gray-400">
              No skills found in this category.
            </p>
          </div>
        )}

        {/* Summary Stats */}
        <div className="mt-16 pt-12 border-t border-gray-200 dark:border-gray-800">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "20+", label: "Technologies" },
              { value: "5+", label: "Years Experience" },
              { value: "50+", label: "Projects" },
              { value: "100%", label: "Satisfaction" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


// // src/app/components/webx/Skills.tsx

// "use client";

// import { useState } from "react";
// import clsx from "clsx";
// import {
//   Code2,
//   Database,
//   Cloud,
//   Layers,
//   Server,
//   Palette,
//   FileCode2,
//   GitBranch,
//   Globe,
//   Wrench,
// } from "lucide-react";

// type Skill = {
//   name: string;
//   icon: any;
//   years: number;
//   level: number;
//   category: string;
// };

// type Category = {
//   id: string;
//   label: string;
//   icon: any;
// };

// const skills: Skill[] = [
//   { name: "React.js", icon: Code2, years: 5, level: 95, category: "frontend" },
//   { name: "Next.js", icon: Layers, years: 4, level: 92, category: "frontend" },
//   { name: "TypeScript", icon: FileCode2, years: 4, level: 90, category: "frontend" },
//   { name: "Tailwind CSS", icon: Palette, years: 3, level: 92, category: "frontend" },
//   { name: "Bootstrap 5", icon: Palette, years: 4, level: 88, category: "frontend" },

//   { name: "Node.js", icon: Server, years: 5, level: 92, category: "backend" },
//   { name: "Express.js", icon: Server, years: 5, level: 90, category: "backend" },
//   { name: "Python", icon: Server, years: 3, level: 85, category: "backend" },

//   { name: "MongoDB", icon: Database, years: 5, level: 95, category: "database" },
//   { name: "Firebase", icon: Database, years: 3, level: 85, category: "database" },

//   {
//     name: "Payment Integration",
//     icon: Wrench,
//     years: 3,
//     level: 85,
//     category: "integrations",
//   },
//   {
//     name: "Digilocker Integration",
//     icon: Wrench,
//     years: 3,
//     level: 85,
//     category: "integrations",
//   },
//   {
//     name: "E-Signature",
//     icon: Wrench,
//     years: 3,
//     level: 85,
//     category: "integrations",
//   },
//   { name: "Meta WhatsApp", icon: Wrench, years: 3, level: 85, category: "integrations" },
//   { name: "OAuth", icon: Wrench, years: 3, level: 85, category: "integrations" },

//   {
//     name: "AWS",
//     icon: Cloud,
//     years: 4,
//     level: 88,
//     category: "cloud",
//   },
//   { name: "Google Cloud", icon: Cloud, years: 2, level: 65, category: "cloud" },
//   { name: "Firebase", icon: Cloud, years: 3, level: 75, category: "cloud" },
//   { name: "Serverless", icon: Cloud, years: 4, level: 90, category: "cloud" },

//   { name: "Git", icon: GitBranch, years: 5, level: 95, category: "tools" },
//   { name: "REST APIs", icon: Wrench, years: 5, level: 95, category: "tools" },
// ];

// const categories: Category[] = [
//   { id: "all", label: "All", icon: Globe },
//   { id: "frontend", label: "Frontend", icon: Code2 },
//   { id: "backend", label: "Backend", icon: Server },
//   { id: "database", label: "Database", icon: Database },
//   { id: "cloud", label: "Cloud & Infra", icon: Cloud },
//   { id: "integrations", label: "Integrations", icon: Wrench },
//   { id: "tools", label: "Tools & Others", icon: Wrench },
// ];

// const getLevelLabel = (level: number): { label: string; color: string } => {
//   if (level >= 90) return { label: "Expert", color: "text-emerald-600 dark:text-emerald-400" };
//   if (level >= 80) return { label: "Advanced", color: "text-blue-600 dark:text-blue-400" };
//   if (level >= 70) return { label: "Proficient", color: "text-indigo-600 dark:text-indigo-400" };
//   return { label: "Intermediate", color: "text-amber-600 dark:text-amber-400" };
// };

// export default function SkillsShowcase() {
//   const [activeCategory, setActiveCategory] = useState("all");

//   const filteredSkills =
//     activeCategory === "all"
//       ? skills
//       : skills.filter((s) => s.category === activeCategory);

//   return (
//     <section className="py-20 md:py-28 bg-white dark:bg-gray-950">
//       <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="text-center mb-16">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
//             Technical Expertise
//           </h2>
//           <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
//             Professional experience across modern web technologies and platforms
//           </p>
//         </div>

//         {/* Category Filter */}
//         <div className="flex flex-wrap justify-center gap-2 mb-12">
//           {categories.map((cat) => {
//             const Icon = cat.icon;
//             const isActive = activeCategory === cat.id;

//             return (
//               <button
//                 key={cat.id}
//                 onClick={() => setActiveCategory(cat.id)}
//                 className={clsx(
//                   "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
//                   isActive
//                     ? "bg-gray-900 dark:bg-white text-white dark:text-gray-900"
//                     : "bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800"
//                 )}
//               >
//                 <Icon className="w-4 h-4" strokeWidth={2} />
//                 <span>{cat.label}</span>
//               </button>
//             );
//           })}
//         </div>

//         {/* Skills Grid */}
//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
//           {filteredSkills.map((skill, index) => {
//             const Icon = skill.icon;
//             const levelInfo = getLevelLabel(skill.level);

//             return (
//               <div
//                 key={`${skill.name}-${index}`}
//                 className={clsx(
//                   "group relative p-5 rounded-xl",
//                   "bg-gray-50 dark:bg-gray-900",
//                   "border border-gray-200 dark:border-gray-800",
//                   "hover:border-gray-300 dark:hover:border-gray-700",
//                   "hover:shadow-md dark:hover:shadow-gray-950/50",
//                   "transition-all duration-300"
//                 )}
//               >
//                 <div className="flex items-start justify-between">
//                   {/* Left: Icon and Name */}
//                   <div className="flex items-start gap-3 flex-1 min-w-0">
//                     <div className="flex-shrink-0 mt-0.5">
//                       <div className="w-10 h-10 rounded-lg bg-gray-200 dark:bg-gray-800 flex items-center justify-center group-hover:bg-gray-300 dark:group-hover:bg-gray-700 transition-colors">
//                         <Icon className="w-5 h-5 text-gray-700 dark:text-gray-300" strokeWidth={1.5} />
//                       </div>
//                     </div>

//                     <div className="flex-1 min-w-0">
//                       <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1 truncate">
//                         {skill.name}
//                       </h3>
//                       <p className="text-xs text-gray-500 dark:text-gray-500">
//                         {skill.years}+ years experience
//                       </p>
//                     </div>
//                   </div>

//                   {/* Right: Level Badge */}
//                   <div className="flex-shrink-0 ml-2">
//                     <span className={clsx(
//                       "inline-block px-2 py-1 rounded text-[10px] font-semibold uppercase tracking-wide",
//                       levelInfo.color,
//                       "bg-gray-100 dark:bg-gray-800"
//                     )}>
//                       {levelInfo.label}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         {/* Empty State */}
//         {filteredSkills.length === 0 && (
//           <div className="text-center py-20">
//             <p className="text-gray-500 dark:text-gray-400">
//               No skills found in this category.
//             </p>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }