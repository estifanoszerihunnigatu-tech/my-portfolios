import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const skills = [
    'React', 'Node.js', 'TypeScript', 'Python', 'MongoDB',
    'AWS', 'Docker', 'Git', 'UI/UX Design', 'GraphQL'
  ]

  return (
    <section id="about" className="py-20">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title text-center">
            About <span className="highlight">Me</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={inView ? { x: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative">
                <div className="rounded-lg overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
                  <div className="w-full h-64 bg-gradient-to-br from-[#112240] via-[#1a365d] to-[#0a192f] relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#64ffda]/10 to-[#00a8cc]/10"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-r from-[#64ffda] to-[#00a8cc] flex items-center justify-center">
                          <span className="text-3xl">👨‍💻</span>
                        </div>
                        <p className="text-[#64ffda] font-semibold">Creative Developer</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 border-4 border-[#64ffda] rounded-lg -z-10 animate-pulse"></div>
                <div className="absolute -top-6 -left-6 w-20 h-20 bg-[#64ffda]/20 rounded-full blur-xl animate-bounce"></div>
              </div>
            </motion.div>

            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={inView ? { x: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h3 className="text-2xl font-bold mb-4">A dedicated Full Stack Developer</h3>
              <p className="text-gray-400 mb-6">
                With over 5 years of experience in web development, I specialize in 
                creating responsive, user-friendly applications using modern technologies. 
                My passion lies in solving complex problems and delivering high-quality 
                software solutions.
              </p>
              <p className="text-gray-400 mb-8">
                I'm constantly learning and adapting to new technologies to stay at 
                the forefront of web development. When I'm not coding, you can find me 
                exploring new frameworks, contributing to open-source projects, or hiking 
                in the mountains.
              </p>

              <div>
                <h4 className="text-xl font-bold mb-4">My Skills</h4>
                <div className="flex flex-wrap gap-3">
                  {skills.map((skill, index) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: index * 0.05 + 0.6 }}
                      className="px-4 py-2 bg-[#112240] rounded-full text-sm hover:bg-[#64ffda] hover:text-[#0a192f] transition-all cursor-pointer"
                      whileHover={{ y: -3 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About