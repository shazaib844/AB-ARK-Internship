export interface ApiResponse {
  results: User[];
}

export interface User {
  email: string;

  name: {
    title: string;
    first: string;
    last: string;
  };

  location: {
    street: {
      number: number;
      name: string;
    };
    city: string;
    country: string;
  };

  dob: {
    date: string;
    age: number;
  };

  phone: string;

  login: {
    uuid: string;
    password: string;
  };

  picture: {
    large: string;
    medium: string;
    thumbnail: string;
  };
}
