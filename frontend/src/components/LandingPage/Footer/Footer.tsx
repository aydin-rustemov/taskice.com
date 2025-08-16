import React from 'react';
import { IconType } from 'react-icons';
import { 
  FaTwitter, 
  FaLinkedin, 
  FaGithub, 
  FaInstagram,
} from 'react-icons/fa';
import { 
  MdSecurity, 
  MdSupport, 
  MdBusinessCenter,
  MdIntegrationInstructions,
  MdWeb,
  MdPhoneIphone,
  MdAndroid,
  MdComputer,
  MdHelp,
  MdContactSupport,
  MdPrivacyTip,
  MdGavel,
  MdEmail,
  MdAttachMoney
} from 'react-icons/md';


interface FooterDict {
  name: string;
  description: string;
  socials: Array<{
    icon: string,
    href: string,
    alt: string
  }>,
  col: Array<{
    title: string;
    links: Array<{
      icon?: string;
      href: string;
      name?: string;
      security?: string;
    }>;
  }>;
  rights: string;
  madeTitle: string;
}

const Footer = ({ dict }: { dict: FooterDict }) => {
  
  const getIcon = (iconName: string) => {
  const iconMap: { [key: string]: IconType } = {
    BsTwitter: FaTwitter,
    BsGithub: FaGithub,
    BsLinkedin: FaLinkedin,
    BsInstagram: FaInstagram,
    MdBusinessCenter: MdBusinessCenter,
    MdSecurity: MdSecurity,
    MdIntegrationInstructions: MdIntegrationInstructions,
    MdAttachMoney: MdAttachMoney,
    MdWeb: MdWeb,
    MdPhoneIphone: MdPhoneIphone,
    MdAndroid: MdAndroid,
    MdComputer: MdComputer,
    MdHelp: MdHelp,
    MdContactSupport: MdContactSupport,
    MdPrivacyTip: MdPrivacyTip,
    MdGavel: MdGavel,
    MdEmail: MdEmail,
  };
  
  return iconMap[iconName] || MdSupport;
};

  
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Brand Section */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                {dict.name}
              </h2>
              <p className="text-slate-300 leading-relaxed text-sm lg:text-base">
                {dict.description}
              </p>
            </div>
            
            {/* Social Media Icons */}
            <div className="flex space-x-4">
              {dict.socials?.map((social, index) => {
                const IconComponent = getIcon(social.icon);
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.alt}
                    className="w-10 h-10 bg-slate-700 hover:bg-blue-600 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/25"
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {dict.col?.map((column, columnIndex) => (
                <div key={columnIndex} className="space-y-4">
                  <h3 className="text-lg font-semibold text-white border-b border-slate-700 pb-2">
                    {column.title}
                  </h3>
                  <ul className="space-y-3">
                    {column.links?.map((link, linkIndex) => {
                      const IconComponent = link.icon ? getIcon(link.icon) : null;
                      const linkText = link.name || link.security || '';
                      
                      return (
                        <li key={linkIndex}>
                          <a
                            href={link.href}
                            className="flex items-center space-x-2 text-slate-300 hover:text-white transition-colors duration-200 group"
                          >
                            {IconComponent && (
                              <IconComponent className="w-4 h-4 group-hover:text-blue-400 transition-colors duration-200" />
                            )}
                            <span className="text-sm hover:underline">
                              {linkText}
                            </span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="text-slate-400 text-sm">
              © {new Date().getFullYear()} {dict.rights}
            </div>
            <div className="text-slate-400 text-sm flex items-center space-x-1">
              <span>{dict.madeTitle}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;