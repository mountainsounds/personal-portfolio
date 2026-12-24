export const pipelineStages = [
  {
    name: "Interface",
    blurb:
      "Several teams share the same front end. Part of my job is checking how a change to one component affects the other places we use it.",
    techs: ["React", "TypeScript"],
  },
  {
    name: "Services",
    blurb:
      "I work on APIs and on background jobs that keep running after you close the tab.",
    techs: ["Java", "Dropwizard"],
  },
  {
    name: "Data and events",
    blurb:
      "I work on how we store data and how one service tells another that something changed.",
    techs: ["MySQL", "HBase", "Kafka", "S3"],
  },
  {
    name: "After release",
    blurb:
      "I use search and dashboards to check that a feature works. Product analytics tell me whether anyone’s using it.",
    techs: ["Elasticsearch", "Amplitude", "Grafana"],
  },
];

export const personalStack = [
  { label: "Web and mobile", techs: ["Next.js", "React Native", "Expo"] },
  { label: "Payments and email", techs: ["Stripe", "Resend"] },
  { label: "Data", techs: ["Supabase", "Postgres"] },
  { label: "Hosting and errors", techs: ["Vercel", "Sentry"] },
];
