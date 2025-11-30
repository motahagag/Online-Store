import React from 'react'

const ContactInfo = () => {
    const contactMethods = [
      { 
        icon: 'mail', 
        title: 'Email Us', 
        info: 'mohamed48.taha48@gmail.com',
        description: 'Send us an email anytime'
      },
      { 
        icon: 'phone', 
        title: 'Call Us', 
        info: '+201091042362',
        description: 'Sat-wednesday from 8am to 6pm'
      },
      { 
        icon: 'map-pin', 
        title: 'Visit Us', 
        info: 'Egypt El-Qalubuia El-Qanatir-El-Khairia',
        description: 'Come visit our store'
      },
      { 
        icon: 'message-circle', 
        title: 'Live Chat', 
        info: 'Chat with our team',
        description: 'Available 24/7'
      }
    ];
  return (
    <section className="px-4 py-16" data-name="contact-info" data-file="components/ContactInfo.js">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactMethods.map((method, index) => (
              <div key={index} className="p-6 text-center transition bg-white shadow-md rounded-xl hover:shadow-lg">
                <div className="flex items-center justify-center mx-auto mb-4 bg-orange-100 rounded-full w-14 h-14">
                  <div className={`icon-${method.icon} text-2xl text-[var(--secondary-color)]`}></div>
                </div>
                <h3 className="mb-2 text-lg font-semibold">{method.title}</h3>
                <p className="text-[var(--primary-color)] font-medium mb-1">{method.info}</p>
                <p className="text-sm text-[var(--text-light)]">{method.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default ContactInfo;