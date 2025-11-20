import React from 'react'

const Pay = () => {
  return (
    <div className="check">
      <div className="bg-dark-subtle row p-4">
        <form className="bg-dark-subtle w-100 h-auto text-start col-md-2 col-lg-2">
          <div className="d-flex">
            <div className="w-50 p-3">
              <h4 className="fs-5 text-danger">Billing Address</h4>
              <label className="form-check-label">Full Name:</label>
              <input className="form-input form-control w-100" placeholder="Enter Your Full Name" type="text" />

              <label className="form-check-label">Email:</label>
              <input className="form-input form-control w-100" placeholder="Enter Email" type="email" />

              <label className="form-check-label">Address:</label>
              <input className="form-input form-control w-100" placeholder="Enter Address" type="text" />

              <label className="form-check-label">City:</label>
              <input className="form-input form-control w-100" placeholder="Enter City" type="text" />

              <div className="d-flex mt-2 w-100 mx-auto">
                <div className="w-50 me-2">
                  <label className="form-check-label">State:</label>
                  <input className="form-input form-control w-100 mt-1" placeholder="Enter State" type="text" />
                </div>

                <div className="w-50">
                  <label className="form-check-label">Zip Code:</label>
                  <input className="form-input form-control w-100 mt-1" placeholder="123 456" type="number" />
                </div>
              </div>
            </div>
            <div className="w-50 p-3">
              <h4 className="fs-5 text-danger">Payment</h4>

              <label className="form-check-label">Card Accepted:</label>
              <div>
                <button type="button" className="btn w-25 d-flex gap-2">
                  <img style={{ width: "40px" }} className="object-fit-cover h-auto bg-white"
                    src="https://1000logos.net/wp-content/uploads/2017/06/VISA-Logo-2006.png" alt="Visa" />

                  <img style={{ width: "40px" }} className="object-fit-cover h-auto bg-white"
                    src="https://media.licdn.com/dms/image/v2/D5622AQHlGbBCnx1AcQ/feedshare-shrink_800/feedshare-shrink_800/0/1690623097220?e=2147483647&v=beta&t=jwj_On0vCc46AbN5y3SVLPTdU87zYpsDEaRg9y6PAs4" alt="Card" />

                  <img style={{ width: "40px" }} className="object-fit-cover h-auto bg-white"
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/PayPal.svg/2560px-PayPal.svg.png" alt="PayPal" />

                  <img style={{ width: "40px" }} className="object-fit-cover h-auto bg-white"
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/MasterCard_Logo.svg/1280px-MasterCard_Logo.svg.png" alt="MasterCard" />
                </button>
              </div>

              <label className="form-check-label">Name On Card:</label>
              <input className="form-input form-control w-100" placeholder="Enter Card Name" type="text" />

              <label className="form-check-label">Credit Card Number:</label>
              <input className="form-input form-control w-100" placeholder="1111-2222-3333-4444" type="number" />

              <label className="form-label">Exp Month:</label>
              <select className="form-select w-100">
                {["January","February","March","April","May","June","July","August","September","October","November","December"]
                  .map(month => <option key={month}>{month}</option>)}
              </select>

              <div className="d-flex mt-2 w-100">
                <div className="w-50 me-2">
                  <label className="form-label">Exp Year:</label>
                  <select className="form-select w-100 mt-1">
                    {Array.from({ length: 12 }, (_, i) => 2013 + i).map(year => (
                      <option key={year}>{year}</option>
                    ))}
                  </select>
                </div>

                <div className="w-50">
                  <label className="form-check-label">CVV:</label>
                  <input className="form-input form-control w-100 mt-1" placeholder="1234" type="number" />
                </div>
              </div>
            </div>
          </div>
          <button type="button" className="btn btn-success w-100 p-2">Proceed To Checkout</button>
        </form>
      </div>
    </div>
  )
}

export default Pay