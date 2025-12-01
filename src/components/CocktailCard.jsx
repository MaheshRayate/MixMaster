import { Link } from "react-router-dom";
import Wrapper from "../assets/wrappers/CocktailCard";
import { useOutletContext } from "react-router-dom";
const CocktailCard = ({image,id,name,info,glass}) => {
    
  // const {value}=useOutletContext();
  // console.log(value);
  
  return (
    <Wrapper>
        <div className="img-container">
            <img src={image} className="img" alt={name} />
        </div>
        <div className="footer">
            <h4>{name}</h4>
            <h5>{glass}</h5>
            <p>{info}</p>
            <Link to={`/cocktail/${id}`} className="btn">details</Link>
        </div>
    </Wrapper>
  )
}

export default CocktailCard