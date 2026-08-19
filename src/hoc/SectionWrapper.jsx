import { motion } from 'framer-motion'

import styles from '../styles'
import { staggerContainer } from '../utils/motion'


const SectionWrapper = (Component, idName) =>
    function HOC (){
  return (
    <motion.section
    variants={staggerContainer()}
    initial="hidden"
    whileInView="show"
    viewport={{once: true, amount:0.25}}
    className={`${styles.padding} max-w-[1180px] mx-auto relative z-0 border-t border-divider`}>
    <span className='hash-span' id={idName}>
        &nbsp;
    </span>
        <Component/>
    </motion.section>
  )
}

export default SectionWrapper