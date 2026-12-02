
"use client"

import { useId } from "react"
import Particles, { ParticlesProvider } from "@tsparticles/react"
import type { Container, Engine } from "@tsparticles/engine"
import { loadSlim } from "@tsparticles/slim"
import { cn } from "@/lib/utils"
import { motion, useAnimation } from "motion/react"

type ParticlesProps = {
  id?: string
  className?: string
  background?: string
  particleSize?: number
  minSize?: number
  maxSize?: number
  speed?: number
  particleColor?: string
  particleDensity?: number
}

const particlesInit = async (engine: Engine): Promise<void> => {
  await loadSlim(engine)
}

export const SparklesCore = (props: ParticlesProps) => {
  const {
    id,
    className,
    background,
    particleSize,
    minSize,
    maxSize,
    speed,
    particleColor,
    particleDensity,
  } = props

  const controls = useAnimation()
  const generatedId = useId()

  const particlesLoaded = async (
    container?: Container
  ): Promise<void> => {
    if (!container) return

    await controls.start({
      opacity: 1,
      transition: {
        duration: 1,
      },
    })
  }

  return (
    <ParticlesProvider init={particlesInit}>
      <motion.div
        animate={controls}
        className={cn("opacity-0", className)}
      >
        <Particles
          id={id || generatedId}
          className="h-full w-full"
          particlesLoaded={particlesLoaded}
          options={{
            background: {
              color: {
                value: background || "#0d47a1",
              },
            },

            fullScreen: {
              enable: false,
              zIndex: 1,
            },

            fpsLimit: 120,

            interactivity: {
              events: {
                onClick: {
                  enable: true,
                  mode: "push",
                },
                onHover: {
                  enable: false,
                  mode: "repulse",
                },
              },

              modes: {
                push: {
                  quantity: 4,
                },
                repulse: {
                  distance: 200,
                  duration: 0.4,
                },
              },
            },

            particles: {
              color: {
                value: particleColor || "#ffffff",
              },

              links: {
                enable: false,
              },

              move: {
                enable: true,
                speed: speed || 4,
                direction: "none",
                random: true,
                straight: false,
                outModes: {
                  default: "out",
                },
              },

              number: {
                value: particleDensity || 120,
                density: {
                  enable: true,
                  width: 400,
                  height: 400,
                },
              },

              opacity: {
                value: {
                  min: 0.1,
                  max: 1,
                },
                animation: {
                  enable: true,
                  speed: 1,
                  minimumValue: 0.1,
                  sync: false,
                },
              },

              shape: {
                type: "circle",
              },

              size: {
                value: {
                  min: minSize || particleSize || 1,
                  max: maxSize || particleSize || 3,
                },
              },
            },

            detectRetina: true,
          }}
        />
      </motion.div>
    </ParticlesProvider>
  )
}
