const URL = "https://api.chucknorris.io/jokes/random";

export const fetchJokesApi = async (count: number) => {
  const requests = Array.from({ length: count }, () => fetch(URL));

  const responses = await Promise.all(requests);
  const data = await Promise.all(responses.map((r) => r.json()));

  return data.map((item) => ({
    id: crypto.randomUUID(),
    text: item.value,
  }));
};
