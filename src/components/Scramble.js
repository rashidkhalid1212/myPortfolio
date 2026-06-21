import { useScramble } from "use-scramble";

const Scramble = ({text}) => {

  const { ref, replay } = useScramble({ 
    text: text 
  });

  return <p 
    ref={ref} 
    onMouseOver={replay} 
    onFocus={replay} 
   />
}

export default Scramble;