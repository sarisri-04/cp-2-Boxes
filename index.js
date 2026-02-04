const Box = props => {
  //  Write your code here.
  const {text, className} = props
  return (
    <div className={`box ${className}`}>
      <p className='box-title'>{text}</p>
    </div>
  )
}

const element = (
  //  Write your code here.
  <div className='bg-container'>
    <h1 className='heading'>Boxes</h1>
    <div className='boxes-container'>
      <Box text='Small' className='box-small' />
      <Box text='Medium' className='box-medium' />
      <Box text='Large' className='box-large' />
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
