import tisfPhoto from "../assets/journey/tisf-2019.jpg";

export const STEPS = [
  {
    period: { en: "2026 – present", de: "seit 2026" },
    title: { en: "M.Sc. Computer Science (Informatik)", de: "M.Sc. Informatik" },
    place: { en: "TU Braunschweig · TU9 University", de: "TU Braunschweig · TU9-Universität" },
    current: true,
    text: {
      en: "I choose my modules in Artificial Intelligence and Robotics, with the goal of doing research on AI-supported human-robot interaction.",
      de: "Ich wähle meine Module in Künstlicher Intelligenz und Robotik, mit dem Ziel, zu KI-gestützter Mensch-Roboter-Interaktion zu forschen.",
    },
    tags: [
      { en: "Artificial Intelligence", de: "Künstliche Intelligenz" },
      { en: "Robotics", de: "Robotik" },
      "Machine Learning",
    ],
  },
  {
    period: "2023 – 2026",
    title: { en: "B.Sc. Computer Science (Informatik)", de: "B.Sc. Informatik" },
    place: { en: "TU Dortmund University", de: "Technische Universität Dortmund" },
    text: {
      en: "Thesis: “Conversational Human-in-the-Loop Control for a Domestic Cleaning Robot”. AI-focused electives in Probabilistic Reasoning & Machine Learning, Knowledge Representation, and Efficient Algorithms.",
      de: "Bachelorarbeit: „Conversational Human-in-the-Loop Control for a Domestic Cleaning Robot“. KI-Wahlmodule in Probabilistic Reasoning & Machine Learning, Wissensrepräsentation und Effizienten Algorithmen.",
    },
    tags: [
      { en: "Bachelor Thesis", de: "Bachelorarbeit" },
      { en: "Software Lab (SoPra)", de: "Software-Praktikum (SoPra)" },
      "Scientific Computing",
    ],
  },
  {
    period: "2019",
    title: {
      en: "4th Award · Taiwan International Science Fair (TISF)",
      de: "4. Preis · Taiwan International Science Fair (TISF)",
    },
    place: {
      en: "National Taiwan Science Education Center (NTSEC) · representing ATAST, Tunisia",
      de: "National Taiwan Science Education Center (NTSEC) · für ATAST, Tunesien",
    },
    text: {
      en: "With my teammate Yassine Ben Said, I presented “Turn-On: Free Food and Renewable Energy” in the Environmental Engineering category. A device turns the rotation of wheels (bicycles, motorbikes, cars) into stored electricity, and a smart distribution machine gives out free food or transport tickets in return. We built a working prototype and a SolidWorks 3D model, and ran a user survey.",
      de: "Mit meinem Teamkollegen Yassine Ben Said habe ich „Turn-On: Free Food and Renewable Energy“ in der Kategorie Environmental Engineering vorgestellt. Ein Gerät wandelt die Drehung von Rädern (Fahrräder, Motorräder, Autos) in gespeicherten Strom um, und ein smarter Automat gibt dafür kostenloses Essen oder Fahrkarten aus. Wir haben einen funktionierenden Prototyp und ein SolidWorks-3D-Modell gebaut und eine Umfrage durchgeführt.",
    },
    tags: [
      "Environmental Engineering",
      { en: "Prototyping", de: "Prototypenbau" },
      { en: "Renewable Energy", de: "Erneuerbare Energie" },
      { en: "Teamwork", de: "Teamarbeit" },
    ],
    thumb: {
      src: tisfPhoto,
      alt: { en: "TISF 2019 award ceremony on stage in Taiwan", de: "Preisverleihung der TISF 2019 in Taiwan" },
    },
    links: [
      {
        href: "https://www.ntsec.edu.tw/science/detail.aspx?a=21&cat=15653&sid=15732",
        label: { en: "Official project page (NTSEC)", de: "Offizielle Projektseite (NTSEC)" },
      },
      { href: "/certificates/tisf-2019-award.jpg", label: { en: "Award certificate", de: "Urkunde" } },
      { href: "/certificates/tisf-2019-project.pdf", label: { en: "Project abstract", de: "Projekt-Abstract" } },
    ],
  },
  {
    period: "2016 – 2018",
    title: { en: "Science & Technology Camps · ATAST", de: "Wissenschafts- und Technikcamps · ATAST" },
    place: {
      en: "Tunisian Association for the Future of Science and Technology",
      de: "Tunesische Vereinigung für die Zukunft von Wissenschaft und Technik",
    },
    text: {
      en: "Took part in the National Science and Technology Camps (STC 2017 and STC 2018) and the ATAST summer program 2018, working on hands-on science and technology projects. Through ATAST, our team went on to represent Tunisia at TISF 2019.",
      de: "Teilnahme an den nationalen Wissenschafts- und Technikcamps (STC 2017 und STC 2018) und am ATAST-Sommerprogramm 2018 mit praktischen Projekten. Über ATAST hat unser Team Tunesien bei der TISF 2019 vertreten.",
    },
    tags: ["STEM", { en: "Science Camps", de: "Wissenschaftscamps" }, { en: "Tunisia", de: "Tunesien" }],
  },
];
