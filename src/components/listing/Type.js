export const listingTypes = [
  { label: "Event", value: "event" },
  { label: "Course", value: "course" },
  { label: "Workshop", value: "workshop" },
];

export const listingCategories = [
  // Event categories
  { label: "Education Events", value: "educationEvent", type: ["event"] },
  { label: "Sports Events", value: "sportsEvents", type: ["event"] },
  { label: "Arts Events", value: "artsEvents", type: ["event"] },
  { label: "School Level Events", value: "schoolLevelEvent", type: ["event"] },
  { label: "Inter-School Events", value: "interSchoolEvent", type: ["event"] },
  
  // Course categories
  { label: "Education Course", value: "educationCourse", type: ["course"] },
  { label: "Sports Course", value: "sportsCourse", type: ["course"] },
  { label: "Creative Arts Course", value: "creativeArtsCourse", type: ["course"] },
  { label: "Extra Curriculum Courses", value: "extraCurriculumCourses", type: ["course"] },
  { label: "Most Popular Trending Courses", value: "mostPopularTrendingCourses", type: ["course"] },
];

export const listingSubCategories = [
  // Event subcategories
  { 
    label: "Science Olympiad Foundation (SOF) Olympiad", 
    value: "scienceOlympiadFoundationSOFOlympiad", 
    category: ["educationEvent", "schoolLevelEvent", "interSchoolEvent"]
  },
  { 
    label: "International Science Olympiads (Government Supported)", 
    value: "internationalScienceOlympiads", 
    category: ["educationEvent", "interSchoolEvent"]
  },
  { 
    label: "TCS InQuizitive", 
    value: "tcsInquizitive", 
    category: ["educationEvent", "schoolLevelEvent"]
  },
  { 
    label: "School Level Science Fair", 
    value: "schoolLevelScienceFair", 
    category: ["educationEvent", "schoolLevelEvent"]
  },
  { 
    label: "Inter-School Sports Competition", 
    value: "interSchoolSportsCompetition", 
    category: ["sportsEvents", "interSchoolEvent"] 
  },

  // Course subcategories
  {
    label: "Robotics and Coding Programs",
    value: "roboticsAndCodingPrograms",
    category: ["educationCourse", "extraCurriculumCourses", "mostPopularTrendingCourses"],
  },
  {
    label: "Advanced Technology Courses",
    value: "advancedTechnologyCourses",
       category: ["educationCourse", "extraCurriculumCourses", "mostPopularTrendingCourses"],
  },
];