import { useLoaderData } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { CocktailCard, CocktailList, SearchForm } from "../components";
import axios from "axios";
const searchUrl = import.meta.env.VITE_API_URL;

const searchCocktailsQuery = (searchTerm) => {
  return {
    queryKey: ["search", searchTerm || "cocktail"],
    queryFn: async () => {
      const response = await axios.get(`${searchUrl}?s=${searchTerm}`);
      return response.data.drinks;
    },
  };
};

// WE NEED TO RETURN FROM A LOADER ELSE IT WILL GIVE ERROR
export const loader =
  (queryClient) =>
  async ({ request }) => {
    const url = new URL(request.url);
    const searchTerm = url.searchParams.get("search") || "cocktail";
    await queryClient.ensureQueryData(searchCocktailsQuery(searchTerm));
    return { searchTerm };
  };

const Landing = () => {
  const { searchTerm } = useLoaderData();
  const { data: drinks } = useQuery(searchCocktailsQuery(searchTerm));

  // console.log(drinks);

  return (
    <>
      <SearchForm searchTerm={searchTerm} />
      <CocktailList drinks={drinks} />
    </>
  );
};

export default Landing;
