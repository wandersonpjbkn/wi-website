const MESSAGE = 'Olá, Wanderson! Vi o seu portfólio e quero conversar.'

export const whatsappUrl = (phone: string) =>
  `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(MESSAGE)}`
