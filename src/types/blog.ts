export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
  content: {
    description: string;
    details: {
      date: string;
      location: string;
      categories: {
        name: string;
        birthYears: string;
      }[];
      duration: string;
      awards: string[];
      registrationFee: string;
      registrationDeadline: string;
      vacancies: string;
      contacts: string[];
      support: string;
    };
  };
}
