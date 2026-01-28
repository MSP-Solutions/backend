// services/dashboard.service.js
import * as alumniService from "./alumni.service.js";
import * as blogService from "./blog.service.js";
import * as eventProjectService from "./eventProject.service.js";
import * as teacherService from "./teacher.service.js";
// import * as noticeService from "./notice.service.js";

export const getDashboardData = async () => {
  const dashboard = {};

  // --- Summary counts ---
  const summary = {
    totalTeachers: await teacherService.countTeachers(),
    totalBlogs: await blogService.countBlogs(),
    totalAlumni: await alumniService.countAlumni(),
    totalEvents: await eventProjectService.countEvents(),
  };
  dashboard.summary = summary;

  // --- Recent items (limit 5) ---
  dashboard.recentTeachers = await teacherService.getRecentTeachers(5);
  dashboard.recentBlogs = await blogService.getRecentBlogs(5);
  dashboard.recentAlumni = await alumniService.getRecentAlumni(5);
  dashboard.recentEvents = await eventProjectService.getRecentEvents(5);
  return dashboard;
};
