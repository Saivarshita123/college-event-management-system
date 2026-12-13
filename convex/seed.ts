import { internalMutation } from "./_generated/server";
import type { Id } from "./_generated/dataModel";

const categories = [
  { name: "Exams & Academic Activities", slug: "exams-academic-activities", description: "Exam information, academic support and study sessions.", color: "#1d5fd0" },
  { name: "Workshops & Training", slug: "workshops-training", description: "Practical workshops and skill-building sessions.", color: "#0b8d9f" },
  { name: "Hackathons & Technical Events", slug: "hackathons-technical-events", description: "Build, experiment and compete with technology.", color: "#4f46a5" },
  { name: "Cultural Events", slug: "cultural-events", description: "Arts, performances and campus celebrations.", color: "#b54764" },
  { name: "Sports & Fitness", slug: "sports-fitness", description: "Team sports, fitness and friendly competition.", color: "#16804a" },
  { name: "Seminars & Guest Lectures", slug: "seminars-guest-lectures", description: "Talks and discussions on study, careers and technology.", color: "#a05a16" },
  { name: "Student Clubs & Activities", slug: "student-clubs-activities", description: "Meetups, exhibitions and student-led communities.", color: "#0874a5" },
  { name: "General Campus Events", slug: "general-campus-events", description: "Orientation, exhibitions and shared campus moments.", color: "#50627a" },
] as const;

const events = [
  { category: "exams-academic-activities", title: "Mid-Semester Examination Information Session", slug: "demo-mid-semester-exam-information-session", type: "Academic", summary: "Get a clear overview of the upcoming mid-semester assessment period.", details: "Review the published assessment timetable, room guidance and preparation resources with the academic support team. Bring questions about scheduling and exam-day arrangements.", venue: "Main Lecture Hall", days: 14, duration: 90, seats: 160, image: "photo-1503676260728-1c00da094a0b" },
  { category: "exams-academic-activities", title: "End-Semester Examination Preparation Briefing", slug: "demo-end-semester-exam-preparation-briefing", type: "Academic", summary: "Plan your revision schedule and understand end-of-term exam procedures.", details: "This practical briefing covers study planning, exam regulations, accessible support resources and where to find the current examination timetable.", venue: "Learning Commons, Room 204", days: 18, duration: 75, seats: 120, image: "photo-1434030216411-0b793f4b4173" },
  { category: "exams-academic-activities", title: "Academic Planning and Study Skills Workshop", slug: "demo-academic-planning-study-skills-workshop", type: "Workshop", summary: "Build a realistic weekly plan for coursework, revision and rest.", details: "Work through prioritization, active recall and time-blocking exercises. Participants leave with a practical study plan they can adapt to their current modules.", venue: "Study Centre, Room 3", days: 22, duration: 120, seats: 48, image: "photo-1523050854058-8df90110c9f1" },
  { category: "workshops-training", title: "Full Stack Web Development Workshop", slug: "demo-full-stack-web-development-workshop", type: "Workshop", summary: "Build a small web application while exploring modern frontend and backend concepts.", details: "A guided, beginner-friendly session covering project structure, component-driven interfaces, API concepts and deployment considerations. Bring a laptop with a code editor installed.", venue: "Computing Lab 2", days: 27, duration: 180, seats: 36, image: "photo-1517245386807-bb43f82c33c4" },
  { category: "workshops-training", title: "Python Programming Bootcamp", slug: "demo-python-programming-bootcamp", type: "Workshop", summary: "Practice Python fundamentals through short, hands-on programming exercises.", details: "Participants work through data types, control flow, functions and simple file processing. The session is suitable for students who are new to Python or want a structured refresher.", venue: "Computing Lab 1", days: 31, duration: 150, seats: 40, image: "photo-1516321318423-f06f85e504b3" },
  { category: "workshops-training", title: "Resume and Interview Preparation Session", slug: "demo-resume-interview-preparation-session", type: "Workshop", summary: "Turn project experience into concise resume points and practice interview responses.", details: "Review common resume structures, project storytelling and interview preparation. Activities use fictional examples and peer practice; no employer or placement outcome is promised.", venue: "Career Resource Room", days: 35, duration: 120, seats: 60, image: "photo-1521737711867-e3b97375f902" },
  { category: "hackathons-technical-events", title: "Campus Innovation Hackathon", slug: "demo-campus-innovation-hackathon", type: "Hackathon", summary: "Collaborate in a short build sprint around practical campus challenges.", details: "Form a team, choose a problem statement and create a working prototype during the event. The schedule includes team check-in, build time, mentor office hours and project presentations.", venue: "Innovation Studio", days: 40, duration: 480, seats: 120, image: "photo-1531482615713-2afd69097998" },
  { category: "hackathons-technical-events", title: "AI and Machine Learning Challenge", slug: "demo-ai-machine-learning-challenge", type: "Technical event", summary: "Explore a small, well-scoped machine-learning problem with a student team.", details: "Teams compare approaches, document assumptions and present a reproducible prototype. The challenge emphasizes responsible evaluation and clear communication over leaderboard placement.", venue: "Engineering Project Lab", days: 45, duration: 300, seats: 80, image: "photo-1518770660439-4636190af475" },
  { category: "hackathons-technical-events", title: "Web Development Project Competition", slug: "demo-web-development-project-competition", type: "Coding competition", summary: "Present a useful web project and explain the decisions behind its design.", details: "Participants demonstrate a web project, describe its intended users and answer questions about accessibility, data handling and implementation. Projects may be individual or team-built.", venue: "Digital Learning Theatre", days: 49, duration: 240, seats: 100, image: "photo-1522071820081-009f0129c71c" },
  { category: "cultural-events", title: "Annual Cultural Fest", slug: "demo-annual-cultural-fest", type: "Cultural event", summary: "Spend an afternoon with student performances, creative displays and campus activities.", details: "The programme brings together music, dance, spoken word and student-made exhibits. The running order and participation guidance will be shared by organizers before the event.", venue: "Central Courtyard", days: 54, duration: 360, seats: 300, image: "photo-1506157786151-b8491531f063" },
  { category: "cultural-events", title: "Inter-College Talent Showcase", slug: "demo-inter-college-talent-showcase", type: "Cultural event", summary: "A stage for student performers to share music, dance and spoken-word pieces.", details: "The showcase features short performances from participating student groups. This fictional development listing does not represent confirmed external institutions or partnerships.", venue: "Performing Arts Hall", days: 58, duration: 210, seats: 220, image: "photo-1492684223066-81342ee5ff30" },
  { category: "cultural-events", title: "Music and Dance Competition", slug: "demo-music-dance-competition", type: "Cultural event", summary: "Watch student acts compete across music and dance categories.", details: "The event includes a welcome, performance rounds and a closing session. Participants should review stage timing and equipment guidance before arrival.", venue: "Student Centre Stage", days: 62, duration: 180, seats: 180, image: "photo-1501386761578-eac5c94b800a" },
  { category: "sports-fitness", title: "Inter-Department Cricket Tournament", slug: "demo-inter-department-cricket-tournament", type: "Sports event", summary: "Support department teams during a friendly campus cricket tournament.", details: "The tournament is scheduled as a series of short-format matches. Team registration, equipment guidance and weather updates will be coordinated by event organizers.", venue: "Campus Sports Ground", days: 67, duration: 300, seats: 240, image: "photo-1461896836934-ffe607ba8211" },
  { category: "sports-fitness", title: "Campus Badminton Championship", slug: "demo-campus-badminton-championship", type: "Sports event", summary: "Join singles and doubles badminton brackets for an afternoon of play.", details: "Players should arrive early for check-in and bring suitable court shoes. Match brackets and court assignments will be posted at the venue.", venue: "Indoor Sports Hall", days: 71, duration: 240, seats: 96, image: "photo-1517649763962-0c623066013b" },
  { category: "sports-fitness", title: "Annual Sports Meet", slug: "demo-annual-sports-meet", type: "Sports event", summary: "Take part in a campus day of track, field and team activities.", details: "The programme offers a range of recreational and competitive activities. Participants can review event timings, accessibility information and safety guidance at check-in.", venue: "Athletics Field", days: 76, duration: 360, seats: 320, image: "photo-1579952363873-27f3bade9f55" },
  { category: "seminars-guest-lectures", title: "Emerging Technology Seminar", slug: "demo-emerging-technology-seminar", type: "Seminar", summary: "Discuss current directions in software, data and responsible technology.", details: "A seminar-style session with short topic introductions and a moderated question period. The event focuses on broad technical themes rather than a named or confirmed guest speaker.", venue: "Main Lecture Theatre", days: 81, duration: 90, seats: 140, image: "photo-1475721027785-f74eccf877e2" },
  { category: "seminars-guest-lectures", title: "Career Opportunities in Technology", slug: "demo-career-opportunities-in-technology", type: "Seminar", summary: "Map technical interests to common roles, skills and portfolio evidence.", details: "Explore software, data, design and infrastructure career paths through fictional scenarios and a guided skills-mapping exercise. No hiring or placement outcome is implied.", venue: "Career Resource Room", days: 85, duration: 100, seats: 110, image: "photo-1505373877841-8d25f7d46678" },
  { category: "seminars-guest-lectures", title: "Industry Insights and Expert Talk", slug: "demo-industry-insights-expert-talk", type: "Guest lecture", summary: "A discussion of collaboration, product delivery and learning in technical teams.", details: "The session uses a moderated talk format with audience questions. Speaker details are intentionally not specified in this development listing.", venue: "Digital Learning Theatre", days: 89, duration: 90, seats: 160, image: "photo-1591115765373-5207764f72e7" },
  { category: "student-clubs-activities", title: "Coding Club Meetup", slug: "demo-coding-club-meetup", type: "Club activity", summary: "Meet peers, share current projects and choose a small collaborative coding exercise.", details: "The meetup is open to students at different experience levels. Bring a laptop if you want to participate in the optional paired exercise.", venue: "Student Collaboration Hub", days: 93, duration: 120, seats: 60, image: "photo-1522202176988-66273c2fd55f" },
  { category: "student-clubs-activities", title: "Photography Club Exhibition", slug: "demo-photography-club-exhibition", type: "Club activity", summary: "Explore a student-curated exhibition on campus life and visual storytelling.", details: "The exhibition includes photography from student contributors and a short discussion about composition, consent and documenting shared spaces.", venue: "Arts Building Gallery", days: 97, duration: 180, seats: 100, image: "photo-1452587925148-ce544e77e70d" },
  { category: "student-clubs-activities", title: "Student Community Orientation", slug: "demo-student-community-orientation", type: "Club activity", summary: "Find student groups, learn how to join and meet community organizers.", details: "Representatives introduce their activities and explain typical meeting formats. The session is designed to help students find a group that fits their interests.", venue: "Student Centre, Room 1", days: 101, duration: 120, seats: 180, image: "photo-1528605248644-14dd04022da1" },
  { category: "general-campus-events", title: "Freshers Welcome Celebration", slug: "demo-freshers-welcome-celebration", type: "Campus event", summary: "An informal welcome with campus activities and opportunities to meet fellow students.", details: "The event includes a welcome session, student-led activities and information about campus services. Check-in and accessibility details will be available at the venue.", venue: "Central Courtyard", days: 105, duration: 180, seats: 260, image: "photo-1527529482837-4698179dc6ce" },
  { category: "general-campus-events", title: "Campus Orientation Programme", slug: "demo-campus-orientation-programme", type: "Campus event", summary: "Get familiar with campus services, shared spaces and the academic calendar.", details: "A guided orientation covering key student services, library access, learning spaces and common campus processes. The programme includes time for questions.", venue: "Main Lecture Hall", days: 109, duration: 150, seats: 240, image: "photo-1517457373958-b7bdd4587205" },
  { category: "general-campus-events", title: "Student Project Exhibition", slug: "demo-student-project-exhibition", type: "Campus event", summary: "Browse student projects and hear how teams developed their ideas.", details: "Students present projects from coursework and independent exploration. Visitors can ask about methods, tools and lessons learned; no competition results are implied.", venue: "Engineering Atrium", days: 113, duration: 210, seats: 200, image: "photo-1504384308090-c894fdcc538d" },
] as const;

export const seedDemoData = internalMutation({
  args: {},
  handler: async (ctx) => {
    const categoryIds = new Map<string, Id<"categories">>();
    let categoriesCreated = 0;
    for (const category of categories) {
      const existing = await ctx.db.query("categories").withIndex("by_slug", (q) => q.eq("slug", category.slug)).first();
      if (existing) {
        if (!existing.active) throw new Error(`Cannot seed events into inactive category ${category.slug}; activate it first.`);
        categoryIds.set(category.slug, existing._id);
        continue;
      }
      const id = await ctx.db.insert("categories", { ...category, active: true, createdAt: Date.now(), createdBy: "development-demo-seed" });
      categoryIds.set(category.slug, id);
      categoriesCreated += 1;
    }

    let eventsCreated = 0;
    for (const [index, event] of events.entries()) {
      const existing = await ctx.db.query("events").withIndex("by_slug", (q) => q.eq("slug", event.slug)).first();
      if (existing) continue;
      const categoryId = categoryIds.get(event.category);
      if (!categoryId) throw new Error(`Missing seed category ${event.category}.`);
      const start = new Date(Date.now() + event.days * 24 * 60 * 60 * 1000);
      start.setUTCHours(14 + (index % 5), 0, 0, 0);
      const end = new Date(start.getTime() + event.duration * 60 * 1000);
      const deadline = new Date(start.getTime() - 3 * 24 * 60 * 60 * 1000);
      const description = `${event.summary}\n\n${event.details}\n\nDevelopment demo: fictional event information for local preview and interaction testing.`;
      await ctx.db.insert("events", {
        title: event.title,
        slug: event.slug,
        description,
        imageUrl: `https://images.unsplash.com/${event.image}?auto=format&fit=crop&w=1200&q=82`,
        type: event.type,
        categoryId,
        date: start.toISOString(),
        endDate: end.toISOString(),
        registrationDeadline: deadline.toISOString(),
        venue: event.venue,
        seats: event.seats,
        registered: 0,
        status: "published",
        organizerId: "development-demo-seed",
        createdAt: Date.now(),
      });
      eventsCreated += 1;
    }

    const announcementTitle = "Development preview: campus event listings are ready";
    const announcement = await ctx.db.query("announcements").withIndex("by_published", (q) => q.eq("published", true)).collect();
    let announcementCreated = false;
    if (!announcement.some((row) => row.title === announcementTitle)) {
      await ctx.db.insert("announcements", {
        title: announcementTitle,
        body: "This is a fictional development notice used to preview the CampusFlow announcements feed. It is not an official campus communication.",
        published: true,
        createdAt: Date.now(),
        authorId: "development-demo-seed",
      });
      announcementCreated = true;
    }

    return { categoriesCreated, eventsCreated, announcementCreated, totalSeedEvents: events.length };
  },
});