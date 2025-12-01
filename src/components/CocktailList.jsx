import Wrapper from "../assets/wrappers/CocktailList";
import CocktailCard from "./CocktailCard";

const CocktailList = ({ drinks }) => {
  // console.log(drinks)

  if (!drinks) {
    return <h4 style={{ textAlign: "center" }}>No matching cocktail found</h4>;
  }

  const formattedDrinks = drinks?.map((drink) => {
    return {
      id: drink.idDrink,
      name: drink.strDrink,
      image: drink.strDrinkThumb,
      glass: drink.strGlass,
      info: drink.strAlcoholic,
    };
  });

  return (
    <Wrapper>
      {formattedDrinks?.map((drink) => {

        return <CocktailCard key={drink.id} {...drink} />;
      })}
    </Wrapper>
  );
};

export default CocktailList;
