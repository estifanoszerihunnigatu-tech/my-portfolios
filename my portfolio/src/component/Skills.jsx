import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaReact, FaNodeJs, FaPython, FaAws, FaDocker, FaGitAlt } from 'react-icons/fa'
import { SiTypescript, SiMongodb, SiGraphql, SiNextdotjs } from 'react-icons/si'

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React', icon: <FaReact />, level: 90 },
        { name: 'TypeScript', icon: <SiTypescript />, level: 85 },
        { name: 'Next.js', icon: <SiNextdotjs />, level: 80 },
      ],
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', icon: <FaNodeJs />, level: 88 },
        { name: 'Python', icon: <FaPython />, level: 75 },
        { name: 'GraphQL', icon: <SiGraphql />, level: 70 },
      ],
    },
    {
      title: 'Tools & Others',
      skills: [
        { name: 'AWS', icon: <FaAws />, level: 82 },
        { name: 'Docker', icon: <FaDocker />, level: 78 },
        { name: 'MongoDB', icon: <SiMongodb />, level: 85 },
        { name: 'Git', icon: <FaGitAlt />, level: 90 },
      ],
    },
  ]

  return (
    <section id="skills" className="py-20">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title text-center">
            My <span className="highlight">Skills</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ y: 50, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: categoryIndex * 0.2 }}
                className="glass-effect p-6 rounded-xl"
              >
                <h3 className="text-xl font-bold mb-6">{category.title}</h3>
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ x: -20, opacity: 0 }}
                      animate={inView ? { x: 0, opacity: 1 } : {}}
                      transition={{ delay: categoryIndex * 0.2 + skillIndex * 0.1 }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl text-[#64ffda]">
                            {skill.icon}
                          </span>
                          <span className="font-medium">{skill.name}</span>
                        </div>
                        <span className="text-[#64ffda]">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-[#112240] rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-[#64ffda] to-[#00a8cc]"
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : {}}
                          transition={{ duration: 1, delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.3 }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills