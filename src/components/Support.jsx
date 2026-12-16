import { useState, useEffect } from "react";
import "../assets/css/support.css";

function Support() {
  const [activeDoc, setActiveDoc] = useState("");
  const [activeSection, setActiveSection] = useState(null);

  // Open the document selected from the footer
  useEffect(() => {
    function handleHashChange() {
      const hash = window.location.hash.replace("#", "");

      const validDocuments = [
        "faq",
        "shipping-policy",
        "return-policy",
        "privacy-policy",
        "terms",
      ];

      setActiveDoc(validDocuments.includes(hash) ? hash : "");
      setActiveSection(null);
    }

    handleHashChange();

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  // Close popup
  function closeSupport() {
    setActiveDoc("");
    setActiveSection(null);

    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search
    );
  }

  // Change the selected document
  function selectDocument(document) {
    setActiveDoc(document);
    setActiveSection(null);
  }

  // Open or close a document section
  function toggleSection(sectionId) {
    setActiveSection(
      activeSection === sectionId ? null : sectionId
    );
  }

  const documents = {
    faq: {
      title: "Frequently Asked Questions (FAQs)",
      icon: "bx bx-help-circle",
    },
    "shipping-policy": {
      title: "Shipping Policy",
      icon: "bx bxs-truck",
    },
    "return-policy": {
      title: "Return Policy",
      icon: "bx bx-transfer",
    },
    "privacy-policy": {
      title: "Privacy Policy",
      icon: "bx bx-shield-quarter",
    },
    terms: {
      title: "Terms and Conditions",
      icon: "bx bx-file",
    },
  };

  // All expandable sections
  const documentSections = {
    faq: [
      {
        title: "What products does GLOBAL VENTURES sell?",
        answer:
          "GLOBAL VENTURES offers smartphones, tablets, smartwatches, earbuds, headphones, chargers and other mobile accessories.",
      },
      {
        title: "How can I place an order?",
        answer:
          "Browse our website, select your preferred product and add it to your shopping cart. Review your selection and follow the checkout instructions.",
      },
      {
        title: "Do you deliver outside Enugu?",
        answer:
          "Yes. GLOBAL VENTURES offers nationwide delivery across Nigeria. Delivery arrangements depend on your location.",
      },
      {
        title: "How long does delivery take?",
        answer:
          "Delivery time depends on your location, product availability and logistics arrangements.",
      },
      {
        title: "How can I pay for my order?",
        answer:
          "Available payment methods will be communicated during order confirmation.",
      },
      {
        title: "Can I return a product?",
        answer:
          "Eligible products may be returned within seven days of delivery, subject to our Return Policy.",
      },
      {
        title: "What if I receive a damaged product?",
        answer:
          "Contact our customer support team with your order details and photographs of the product.",
      },
      {
        title: "How can I contact customer service?",
        answer:
          "You can reach us by phone, email or WhatsApp.",
      },
    ],

    "shipping-policy": [
      {
        title: "Delivery Coverage",
        answer:
          "We aim to serve customers across Nigeria, including major cities and other accessible locations.",
      },
      {
        title: "Order Processing",
        answer:
          "Orders are reviewed and confirmed before dispatch. Customers may be contacted to verify their order and delivery details.",
      },
      {
        title: "Delivery Time",
        answer:
          "Delivery timelines vary depending on the destination, product availability and logistics arrangements.",
      },
      {
        title: "Delivery Charges",
        answer:
          "Applicable delivery charges will be communicated before an order is completed.",
      },
      {
        title: "Delivery Information",
        answer:
          "Customers are responsible for providing accurate names, phone numbers and delivery addresses.",
      },
      {
        title: "Receiving Your Order",
        answer:
          "Customers are encouraged to inspect their purchases upon delivery and report any visible damage or incorrect items promptly.",
      },
      {
        title: "Delivery Assistance",
        answer:
          "For questions about an order or delivery, contact our customer support team.",
      },
    ],

    "return-policy": [
      {
        title: "Return Period",
        answer:
          "Customers should contact us within seven days of receiving their product if they wish to request a return.",
      },
      {
        title: "Eligible Returns",
        answer:
          "A return request may be considered where a product is damaged on arrival, defective, incorrect or significantly different from its description.",
      },
      {
        title: "Product Condition",
        answer:
          "Where reasonably possible, returned products should include their original packaging, accessories and proof of purchase.",
      },
      {
        title: "How to Request a Return",
        answer:
          "Contact our support team with your order details, reason for the return and supporting photographs where necessary.",
      },
      {
        title: "Product Inspection",
        answer:
          "Returned products may be inspected to establish the reported issue.",
      },
      {
        title: "Refunds",
        answer:
          "Where a refund is approved, the customer will be informed of the refund arrangement and expected processing period.",
      },
      {
        title: "Exchanges",
        answer:
          "An exchange may be considered where a replacement product is available and the request is approved.",
      },
      {
        title: "Consumer Rights",
        answer:
          "Nothing in this policy is intended to remove consumer rights provided under applicable Nigerian law.",
      },
    ],

    "privacy-policy": [
      {
        title: "Information We Collect",
        answer:
          "We may collect your name, email address, phone number, delivery address and order details when you contact us or place an order.",
      },
      {
        title: "How We Use Your Information",
        answer:
          "Information may be used to process orders, arrange deliveries, respond to enquiries, provide customer support and improve our services.",
      },
      {
        title: "Sharing Information",
        answer:
          "Where necessary, relevant information may be shared with service providers involved in fulfilling an order, such as delivery or payment providers.",
      },
      {
        title: "Information Security",
        answer:
          "We aim to use appropriate technical and organisational measures to protect personal information against unauthorised access, loss, misuse or disclosure.",
      },
      {
        title: "Data Retention",
        answer:
          "Personal information should only be retained for as long as necessary for the purposes for which it was collected or as required by applicable law.",
      },
      {
        title: "Your Privacy Rights",
        answer:
          "Under applicable Nigerian data protection law, individuals may have rights to access, correct, request deletion of or object to certain processing of their personal information, subject to legal conditions.",
      },
      {
        title: "Cookies",
        answer:
          "Our website may use cookies or similar technologies to support website functionality and improve browsing.",
      },
      {
        title: "Policy Updates",
        answer:
          "GLOBAL VENTURES may update this policy when necessary. Updated versions will be published on this website.",
      },
      {
        title: "Privacy Enquiries",
        answer: "Email: support@globalventure.com",
      },
    ],

    terms: [
      {
        title: "Acceptance of Terms",
        answer:
          "By accessing or using this website, you agree to comply with these Terms and Conditions and applicable laws.",
      },
      {
        title: "Website Usage",
        answer:
          "Visitors are expected to use this website responsibly. Unauthorised access, misuse or activities that disrupt the website are not permitted.",
      },
      {
        title: "Product Information",
        answer:
          "We aim to provide accurate product descriptions, images and prices. Product availability and specifications should be confirmed before an order is completed.",
      },
      {
        title: "Prices and Payments",
        answer:
          "Product prices are displayed in Nigerian Naira unless otherwise stated. Applicable charges and payment arrangements will be communicated before order confirmation.",
      },
      {
        title: "Orders and Confirmation",
        answer:
          "Placing an order does not automatically mean that it has been accepted. Orders may require confirmation based on availability and payment verification.",
      },
      {
        title: "Customer Responsibilities",
        answer:
          "Customers are responsible for providing accurate information when placing orders and reviewing their selected products and delivery details.",
      },
      {
        title: "Returns and Refunds",
        answer:
          "Returns, exchanges and refunds are handled according to our Return Policy and applicable laws.",
      },
      {
        title: "Intellectual Property",
        answer:
          "Website content, including text, graphics, branding and design elements, should not be reproduced for commercial purposes without appropriate permission.",
      },
      {
        title: "Privacy",
        answer:
          "Your use of this website is also subject to our Privacy Policy.",
      },
      {
        title: "Changes to These Terms",
        answer:
          "GLOBAL VENTURES may revise these Terms and Conditions when necessary.",
      },
      {
        title: "Applicable Law",
        answer:
          "These Terms and Conditions are subject to applicable laws of the Federal Republic of Nigeria.",
      },
      {
        title: "Contact Information",
        answer: (
          <>
            Email: support@globalventure.com
            <br />
            Phone: +234 813 265 2828
            <br />
            Location: Enugu, Nigeria
          </>
        ),
      },
    ],
  };

  // Reusable expandable section
  function renderSections(document) {
    return documentSections[document].map((item, index) => {
      const sectionId = `${document}-${index}`;
      const isOpen = activeSection === sectionId;

      return (
        <div className="faq-item" key={sectionId}>
          <button
            className={`faq-question ${isOpen ? "active" : ""}`}
            onClick={() => toggleSection(sectionId)}
            aria-expanded={isOpen}
            aria-controls={`answer-${sectionId}`}
          >
            <span>
              {index + 1}. {item.title}
            </span>

            <i
              className={`bx ${
                isOpen ? "bx-chevron-up" : "bx-chevron-down"
              }`}
            ></i>
          </button>

          {isOpen && (
            <div
              className="faq-answer"
              id={`answer-${sectionId}`}
            >
              <p>{item.answer}</p>
            </div>
          )}
        </div>
      );
    });
  }

  return (
    <section className="support-section">
      {activeDoc && (
        <div className="support-overlay" onClick={closeSupport}>
          <div
            className="support-modal"
            onClick={(event) => event.stopPropagation()}
          >
            {/* LEFT SIDEBAR */}
            <aside className="support-sidebar">
              <div className="support-logo">
                <h2>GV</h2>

                <div>
                  <h3>GLOBAL</h3>
                  <h3>VENTURES</h3>
                </div>
              </div>

              <nav className="support-nav">
                {Object.entries(documents).map(([key, doc]) => (
                  <button
                    key={key}
                    className={`support-nav-item ${
                      activeDoc === key ? "active" : ""
                    }`}
                    onClick={() => selectDocument(key)}
                  >
                    <i className={doc.icon}></i>
                    <span>{doc.title}</span>
                    <i className="bx bx-chevron-right arrow"></i>
                  </button>
                ))}
              </nav>

              {/* HELP BOX */}
              <div className="support-help">
                <i className="bx bx-headphone"></i>

                <div>
                  <h3>Need Help?</h3>
                  <p>Contact our support team.</p>
                </div>

                <a href="#contact" onClick={closeSupport}>
                  Contact Us <i className="bx bx-right-arrow-alt"></i>
                </a>
              </div>
            </aside>

            {/* RIGHT DOCUMENT AREA */}
            <main className="support-main">
              <button
                className="support-close"
                onClick={closeSupport}
                aria-label="Close support"
              >
                <i className="bx bx-x"></i>
              </button>

              <div className="support-document-content">
                {/* FAQ */}
                {activeDoc === "faq" && (
                  <>
                    <h2>{documents.faq.title}</h2>

                    <div className="faq-list">
                      {renderSections("faq")}
                    </div>
                  </>
                )}

                {/* SHIPPING POLICY */}
                {activeDoc === "shipping-policy" && (
                  <>
                    <h2>{documents["shipping-policy"].title}</h2>

                    <p>
                      GLOBAL VENTURES aims to make gadget shopping
                      convenient by providing delivery services
                      to customers across Nigeria.
                    </p>

                    <div className="faq-list">
                      {renderSections("shipping-policy")}
                    </div>
                  </>
                )}

                {/* RETURN POLICY */}
                {activeDoc === "return-policy" && (
                  <>
                    <h2>{documents["return-policy"].title}</h2>

                    <p>
                      At GLOBAL VENTURES, customer satisfaction
                      matters to us. We provide a seven-day return
                      window for eligible purchases.
                    </p>

                    <div className="faq-list">
                      {renderSections("return-policy")}
                    </div>
                  </>
                )}

                {/* PRIVACY POLICY */}
                {activeDoc === "privacy-policy" && (
                  <>
                    <h2>{documents["privacy-policy"].title}</h2>

                    <p>
                      GLOBAL VENTURES respects the privacy of
                      its website visitors and customers.
                      This policy explains the personal
                      information we may collect and how
                      it should be handled.
                    </p>

                    <div className="faq-list">
                      {renderSections("privacy-policy")}
                    </div>
                  </>
                )}

                {/* TERMS AND CONDITIONS */}
                {activeDoc === "terms" && (
                  <>
                    <h2>{documents.terms.title}</h2>

                    <p>
                      Welcome to GLOBAL VENTURES. These Terms
                      and Conditions explain the basic rules
                      governing the use of our website and
                      the purchase of products through our platform.
                    </p>

                    <div className="faq-list">
                      {renderSections("terms")}
                    </div>
                  </>
                )}
              </div>
            </main>
          </div>
        </div>
      )}
    </section>
  );
}

export default Support;