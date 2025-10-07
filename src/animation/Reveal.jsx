import React, { useEffect, useRef } from 'react'
import { motion, useAnimation, useInView } from "motion/react"

const Reveal = ({ children }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });
    const mainControls = useAnimation();

    useEffect(() => {
        if (inView) {
            mainControls.start('visible')
        }
    }, [inView])

    return (
        <div ref={ref} className='relative overflow-hidden'>
            <motion.div
                variants={{
                    hidden: { opacity: 0, y: 75 },
                    visible: { opacity: 1, y: 0 }
                }}
                initial="hidden"
                animate={mainControls}
                transition={{ duration: 0.75, delay: 0.25 }}
            >
                {children}
            </motion.div>
        </div>
    )
}

export default Reveal