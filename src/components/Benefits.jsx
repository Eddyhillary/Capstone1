import "../assets/css/benefits.css";
function Benefits() {
  return (
    <section className="benefits container">
      
      {/* Benefit 1 */}
      <div className="benefit">
        <i className="fas fa-truck"></i>
        <div>
          <h4>Free Shipping</h4>
          <p>On all Orders</p>
        </div>
      </div>

      {/* Benefit 2 */}
      <div className="benefit">
        <i className="fas fa-shield-alt"></i>
        <div>
          <h4>Secure Payment</h4>
          <p>100% Safe</p>
        </div>
      </div>

      {/* Benefit 3 */}
      <div className="benefit">
        <i className="fas fa-undo"></i>
        <div>
          <h4>7 Days Return</h4>
          <p>Return Policy</p>
        </div>
      </div>

      {/* Benefit 4 */}
      <div className="benefit">
        <i className="fas fa-headset"></i>
        <div>
          <h4>24/7 Support</h4>
          <p>We're to Help</p>
        </div>
      </div>

    </section>
  );
}

export default Benefits;