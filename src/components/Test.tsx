import { Button } from '@mui/material';

const Test = () => {

  const te: number = 23;

  console.log(te)

  return (
    <>
      <Button variant="text">Text</Button>
      <Button variant="contained">Contained</Button>
      <Button variant="outlined">Outlined</Button>
    </>
  )
}

export default Test;
