import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Phone, MapPin, Clock, Sparkles, Heart, Star, Instagram, MessageCircle, Shield, Droplets } from 'lucide-react'
import { motion } from 'framer-motion'
import tamyProfile from './assets/tamy-profile.jpeg'
import './App.css'

function App() {
  const [activeService, setActiveService] = useState(0)

  const services = [
    {
      title: "Manicure",
      description: "Cuidado completo das unhas com técnicas profissionais e produtos de alta qualidade para um visual impecável.",
      icon: <Star className="w-8 h-8" />,
      color: "from-pink-400 to-rose-400"
    },
    {
      title: "Extensão de Cílios",
      description: "Técnica volume brasileiro para um olhar mais expressivo e natural, realizada com materiais esterilizados.",
      icon: <Sparkles className="w-8 h-8" />,
      color: "from-purple-400 to-pink-400"
    },
    {
      title: "Massoterapia",
      description: "Reduz significativamente o stress e ansiedade, alivia tensões musculares e melhora a qualidade do sono.",
      icon: <Heart className="w-8 h-8" />,
      color: "from-rose-400 to-pink-400"
    }
  ]

  const massageTypes = [
    'Massagem para pés e panturrilha',
    'Massagem para pernas e costas',
    'Massagem corporal completa',
    'SPA dos pés',
    'Deep Massagem',
  ];

  const massageBenefits = [
    "Reduz significativamente o stress e ansiedade",
    "Promove bem-estar mental e físico",
    "Alivia tensões e dores musculares",
    "Melhora a qualidade do sono",
    "Estimula a circulação sanguínea",
    "Contribui para eliminação de toxinas",
    "Equilibra níveis de cortisol",
    "Aumenta produção de serotonina e dopamina"
  ]

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50'>
      {/* Header */}
      <motion.header
        className='relative overflow-hidden bg-gradient-to-r from-pink-400 via-rose-400 to-purple-400 text-white'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}>
        <div className='absolute inset-0 bg-black/10'></div>
        <div className='relative container mx-auto px-4 py-16 md:py-24'>
          <div className='flex flex-col md:flex-row items-center gap-8 md:gap-12'>
            <motion.div
              className='flex-1 text-center md:text-left'
              variants={fadeInUp}
              initial='initial'
              animate='animate'>
              <motion.h1
                className='text-4xl md:text-6xl font-bold mb-6 leading-tight'
                style={{ fontFamily: 'Georgia, serif' }}>
                Tamy Carvalho
              </motion.h1>
              <motion.div
                className='space-y-2 text-lg md:text-xl mb-8'
                variants={staggerContainer}
                initial='initial'
                animate='animate'>
                {services.map((service, index) => (
                  <motion.div key={index} variants={fadeInUp}>
                    {service.title}
                  </motion.div>
                ))}
              </motion.div>
              <motion.div variants={fadeInUp}>
                <Button
                  size='lg'
                  className='bg-white text-pink-600 hover:bg-pink-50 font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300'
                  onClick={() =>
                    window.open('https://wa.me/5524999242710', '_blank')
                  }>
                  <MessageCircle className='w-5 h-5 mr-2' />
                  Agendar Atendimento
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              className='flex-shrink-0'
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}>
              <div className='relative'>
                <div className='absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-full blur-xl'></div>
                <img
                  src={tamyProfile}
                  alt='Tamy Carvalho'
                  className='relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-white/30 shadow-2xl'
                />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.header>

      {/* Services Section */}
      <motion.section
        className='py-16 md:py-24'
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}>
        <div className='container mx-auto px-4'>
          <motion.div
            className='text-center mb-16'
            variants={fadeInUp}
            initial='initial'
            whileInView='animate'
            viewport={{ once: true }}>
            <h2 className='text-3xl md:text-4xl font-bold text-gray-800 mb-4'>
              Nossos Serviços
            </h2>
            <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
              Oferecemos tratamentos especializados com técnicas modernas e
              cuidado personalizado para seu bem-estar e beleza.
            </p>
          </motion.div>

          <div className='grid md:grid-cols-3 gap-8 mb-16'>
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}>
                <Card className='h-full cursor-pointer group hover:shadow-xl transition-all duration-300'>
                  <CardContent className='p-6 text-center'>
                    <div
                      className={`inline-flex p-4 rounded-full bg-gradient-to-r ${service.color} text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      {service.icon}
                    </div>
                    <h3 className='text-xl font-semibold text-gray-800 mb-3'>
                      {service.title}
                    </h3>
                    <p className='text-gray-600 leading-relaxed'>
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Safety Section */}
          <motion.div
            className='bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl p-8 mb-16'
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}>
            <div className='text-center'>
              <div className='inline-flex p-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white mb-4'>
                <Shield className='w-8 h-8' />
              </div>
              <h3 className='text-2xl font-bold text-gray-800 mb-4'>
                Segurança e Higiene
              </h3>
              <p className='text-lg text-gray-600'>
                <strong>Todos os materiais são esterilizados</strong> seguindo
                os mais rigorosos protocolos de segurança e higiene para
                garantir sua saúde e bem-estar.
              </p>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Massage Details Section */}
      <motion.section
        className='py-16 md:py-24 bg-white'
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}>
        <div className='container mx-auto px-4'>
          <motion.div
            className='text-center mb-16'
            variants={fadeInUp}
            initial='initial'
            whileInView='animate'
            viewport={{ once: true }}>
            <h2 className='text-3xl md:text-4xl font-bold text-gray-800 mb-4'>
              Massoterapia
            </h2>
            <p className='text-lg text-gray-600 max-w-3xl mx-auto'>
              A massagem relaxante é importante pois reduz significativamente
              o stress e a ansiedade, promovendo bem-estar mental e físico.
            </p>
          </motion.div>

          <div className='grid md:grid-cols-2 gap-12'>
            {/* Types of Massage */}
            <motion.div
              variants={fadeInUp}
              initial='initial'
              whileInView='animate'
              viewport={{ once: true }}>
              <Card>
                <CardContent className='p-8'>
                  <div className='flex items-center mb-6'>
                    <div className='w-12 h-12 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full flex items-center justify-center mr-4'>
                      <Droplets className='w-6 h-6 text-white' />
                    </div>
                    <h3 className='text-2xl font-semibold text-gray-800'>
                      Tipos de Massagem
                    </h3>
                  </div>
                  <div className='space-y-3'>
                    {massageTypes.map((type, index) => (
                      <motion.div
                        key={index}
                        className='flex items-center p-3 bg-pink-50 rounded-lg'
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}>
                        <div className='w-2 h-2 bg-pink-400 rounded-full mr-3'></div>
                        <span className='text-gray-700'>{type}</span>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Benefits */}
            <motion.div
              variants={fadeInUp}
              initial='initial'
              whileInView='animate'
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}>
              <Card>
                <CardContent className='p-8'>
                  <div className='flex items-center mb-6'>
                    <div className='w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center mr-4'>
                      <Heart className='w-6 h-6 text-white' />
                    </div>
                    <h3 className='text-2xl font-semibold text-gray-800'>
                      Benefícios
                    </h3>
                  </div>
                  <div className='space-y-3'>
                    {massageBenefits.map((benefit, index) => (
                      <motion.div
                        key={index}
                        className='flex items-start p-3 bg-purple-50 rounded-lg'
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}>
                        <div className='w-2 h-2 bg-purple-400 rounded-full mr-3 mt-2 flex-shrink-0'></div>
                        <span className='text-gray-700 text-sm leading-relaxed'>
                          {benefit}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section
        className='py-16 md:py-24 bg-gradient-to-r from-pink-100 via-rose-100 to-purple-100'
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}>
        <div className='container mx-auto px-4'>
          <motion.div
            className='text-center mb-16'
            variants={fadeInUp}
            initial='initial'
            whileInView='animate'
            viewport={{ once: true }}>
            <h2 className='text-3xl md:text-4xl font-bold text-gray-800 mb-4'>
              Agende seu Atendimento
            </h2>
            <p className='text-lg text-gray-600'>
              Entre em contato e reserve seu horário com antecedência
            </p>
          </motion.div>

          <div className='grid md:grid-cols-2 gap-8 max-w-4xl mx-auto'>
            <motion.div
              variants={fadeInUp}
              initial='initial'
              whileInView='animate'
              viewport={{ once: true }}>
              <Card className='h-full'>
                <CardContent className='p-8'>
                  <h3 className='text-2xl font-semibold text-gray-800 mb-6'>
                    Informações de Contato
                  </h3>

                  <div className='space-y-4'>
                    <div className='flex items-center gap-4'>
                      <div className='flex-shrink-0 w-12 h-12 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full flex items-center justify-center'>
                        <Phone className='w-6 h-6 text-white' />
                      </div>
                      <div>
                        <p className='font-semibold text-gray-800'>WhatsApp</p>
                        <p className='text-gray-600'>(24) 99924-2710</p>
                      </div>
                    </div>

                    <div className='flex items-center gap-4'>
                      <div className='flex-shrink-0 w-12 h-12 bg-gradient-to-r from-rose-400 to-purple-400 rounded-full flex items-center justify-center'>
                        <MapPin className='w-6 h-6 text-white' />
                      </div>
                      <div>
                        <p className='font-semibold text-gray-800'>Endereço</p>
                        <p className='text-gray-600'>
                          Rua Gulhot Rodrigues, 139
                        </p>
                        <p className='text-gray-600'>Salão Stylus</p>
                        <p className='text-gray-600'>
                          Campos Elíseos - Resende
                        </p>
                      </div>
                    </div>

                    <div className='flex items-center gap-4'>
                      <div className='flex-shrink-0 w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center'>
                        <Clock className='w-6 h-6 text-white' />
                      </div>
                      <div>
                        <p className='font-semibold text-gray-800'>
                          Atendimento
                        </p>
                        <p className='text-gray-600'>Com hora marcada</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              initial='initial'
              whileInView='animate'
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}>
              <Card className='h-full'>
                <CardContent className='p-8 text-center'>
                  <h3 className='text-2xl font-semibold text-gray-800 mb-6'>
                    Reserve seu Horário
                  </h3>

                  <div className='space-y-6'>
                    <p className='text-gray-600 leading-relaxed'>
                      Entre em contato pelo WhatsApp para agendar seu
                      atendimento. Respondo rapidamente e ajudo você a escolher
                      o melhor horário.
                    </p>

                    <Button
                      size='lg'
                      className='w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-semibold py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300'
                      onClick={() =>
                        window.open('https://wa.me/5524999242710', '_blank')
                      }>
                      <MessageCircle className='w-6 h-6 mr-3' />
                      Chamar no WhatsApp
                    </Button>

                    <div className='pt-4 border-t border-gray-200'>
                      <p className='text-sm text-gray-500 mb-4'>
                        Siga-me nas redes sociais
                      </p>
                      <Button
                        variant='outline'
                        size='lg'
                        className='w-full border-pink-300 text-pink-600 hover:bg-pink-50'
                        onClick={() =>
                          window.open(
                            'https://www.instagram.com/tamy_massoterapiaebeleza?igsh=cm0wcW96N2gwNWF1&utm_source=qr ',
                            '_blank'
                          )
                        }>
                        <Instagram className='w-5 h-5 mr-2' />
                        @tamy_massoterapiaebeleza
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className='bg-gray-800 text-white py-8'>
        <div className='container mx-auto px-4 text-center'>
          <p className='text-gray-300'>
            © 2024 Tamy Carvalho. Todos os direitos reservados.
          </p>
          <p className='text-gray-400 text-sm mt-2'>
            Manicure • Extensão de Cílios • Massoterapeuta
          </p>
          <p className='text-gray-300'>Develop by</p>
          <a
            href='https://benhuralbertassi.vercel.app'
            target='_blank'
            rel='noopener noreferrer'>
            <p className='text-gray-400 text-sm mt-2'>BenHur Albertassi</p>
            {/* <img
              className='img_logo'
              src='src/assets/logoBen.png'
              alt='Logo BenHur'
            /> */}
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App
