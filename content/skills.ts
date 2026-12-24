export const pipelineStages = [
  {
    name: "Interface",
    blurb:
      "I build features in a front end that many teams share. A change to a component has to work everywhere it’s used.",
    techs: ["React", "TypeScript"],
  },
  {
    name: "Services",
    blurb:
      "I write the APIs that respond while you wait and the jobs that keep running after you close the tab.",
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
