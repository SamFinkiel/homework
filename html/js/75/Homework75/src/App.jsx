import Address from './Address'
import './App.css'

const date = {
  day: 'Sunday',
  month: 'Jan',
  date: '5th',
  year: '2027'

}

function App() {
  return (
    <>
      <h1>Hello World</h1>
      <p>Today is {date.day}, the {date.date} of {date.month}, in {date.year}</p>
      <Address />
      <Address addressNumProp = '1338' streetProp = '50th street' cityProp = 'Williamsburg' stateProp = 'NJ' zipProp = '087750'/>
    </>
  )
}

export default App
