import { motion } from "framer-motion";

function Research() {
  return (
    <section id="research" className="research">

      <p className="section-subtitle">
        Academic Contributions
      </p>

      <h2>Research & Publications</h2>

      <div className="research-container">

        <motion.div
          className="research-card"
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0 * 0.15 }}
        >
          <h3>Research Paper 1</h3>

          <p>
            A comprehensive study on the use of various Artificial Intelligence and Machine Learning Techniques in the field 
            of Weather Forecasting. Published in IRJMETS, November 2023.
          </p>

          <div className="research-buttons">
            <a href="https://www.irjmets.com/uploadedfiles/paper//issue_11_november_2023/46270/final/fin_irjmets1704177943.pdf">View Publication</a>
            {/*--<a href="#">Certificate</a>--*/}
          </div>
        </motion.div>

        <motion.div
          className="research-card"
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 1 * 0.15 }}
        >
          <h3>Research Paper 2</h3>

          <p>
            A comprehensive approach using Multiple Linear Regression in the field of Weather Prediction. Published in the 
            International Conference on Intellectual Property and Technological Innovations (IC-IPTI 2024)
          </p>

          <div className="research-buttons">
            <a href="https://e-sarthi.lpcps.org.in/uploads/ResearchDocument/2024/1/1065/22.annya.pdf">View Publication</a>
            {/*--<a href="#">Certificate</a>--*/}
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Research;