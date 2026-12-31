// utilities
var get = function (selector, scope) {
  scope = scope ? scope : document;
  return scope.querySelector(selector);
};

var getAll = function (selector, scope) {
  scope = scope ? scope : document;
  return scope.querySelectorAll(selector);
};

// setup typewriter effect in the terminal demo
if (document.getElementsByClassName('demo').length > 0) {
  var i = 0;
  var txt = `whoami

 \ Seasoned IT professional with nearly two decades of experience across systems, networks, and security. Three years of dedicated cybersecurity experience, with a proven record of identifying and reporting vulnerabilities. Certified and volunteer-active, with a commitment to staying current in infrastructure and cybersecurity.

Skills:

Infrastructure, Windows Server, Linux, OS Administration, Networking, LAN, WAN, VPN, DNS, DHCP, Routing, Switching, Firewall Management, Endpoint Security, Antivirus, Network Protection, VMware, Hyper-V, Proxmox, VirtualBox, Cybersecurity, Vulnerability Management, Security Incident Response, IT Monitoring, Alert Management, Infrastructure Performance Management, Microsoft Azure, Google Cloud, Amazon AWS, Identity and Access Management, IAM Process Improvement, Policy Communication, Network Security, Firewalls, WAFs, IDS/IPS, VPNs, Reverse Proxies, Internet Browsing Restrictions, Software Download Controls, Security System Maintenance, Change Control, Cross-Functional Coordination, Threat Mitigation, Client Reporting, AV/EDR, Proxies, Exchange Security, VM Tools, Customer Requirements Management, OWASP, Web Applications and Mobile Applications Penetration Testing, Vulnerability Assessment, SIEM, EDR, Analytical and Critical Thinking, Threat Detection, Event Security, Wireshark, Active Learning, Excellent Communication, Self-Motivated, Computer Networking, Operating Systems, Network Administration, Symantec Endpoint Protection, Risk Mitigation, Tenable Nessus, Splunk SIEM, Threat Research

TOOLS: 

BurpSuite, Nmap, Nessus, Wireshark, Nikto, OpenVas, Metasploit, Hydra, OWASP ZAP, dnSpy, Splunk, Symantec, Sophos, FortiGate, Nessus, OpenVAS, MHN, Kali Linux, Nethunter, OpenEDR, FortiGate, Cyberoam, pfSense, Acunetix, MHN, ELK Stack, Wazuh

Achievements:

- Contributed to the identification and mitigation of a critical vulnerability (XSS) in Codologic's forum application, Codoforum and recognized by The MITRE Corporation and Exploit Database
- Published finding on Portswigger Web Security's website on January 13, 2020 titled "Codoforum software patched against stored XSS vulnerability" , demonstrating expertise in web security

- The MITRE Corporation [CVE-2020-5842] – Codoforum 4.8.3 allows XSS in the user registration page which allows to compromise administrators 
- Exploit Database [EDB-ID: 47876] – Codoforum 4.8.3 – Persistent Cross-Site Scripting
- Exploit Database [GHDB-ID: 5689] – Google Dork Description: intext:”powered by codoforum”inurl:”/user/login”  

Volunteer Experience:

- Volunteer at Kerala Police Cyberdome (2020 - Present)
- Chapter Leader at OWASP Kannur Chapter (2021 - 2023)

Training and Certifications:

- EC-Council Certified Security Analyst (ECSA V9) - Feb 2019 
- Certified Security Analyst (CSA) - 2018
- Apple Certified Support Professional 10.7 (ACSP) - Jul 2012
- Certified Arcos PAM Implementor (CAPI)
- Cisco Certified Network Associate (CCNA)
- Microsoft Certified Systems Engineer (MCSE)

Conferences:

- Organized multiple events as a Chapter Leader at OWASP Kannur Chapter in 2022
- Provided technical support at the Cyber Security Summit 2021 "Real Time Real Attack" hosted by Kerala Police Cyberdome Kozhikode
- Organized Retrain-2021, Adversary Emulation - A Practical Approach with eHackify Cybersecurity Research & Trainings
- Provided technical support at Redteam Hacker Academy's Redteam Security Summit-2018, Cyber Security & Hacking Conference

Open Source projects:

- Ping, GNOME Shell Extension, 2023: designed and published (with AI-assisted development) an extension on the official GNOME Extensions site that shows live IP and domain latency in the top bar. extensions.gnome.org/extension/6260/ping

Interests:

- Reading blogs and articles, attending webinars, workshops, and events, bug and threat hunting, creating CTFs,  open-source AI-assisted software development projects and contributing to the cybersecurity and open-source communities.\

  `;
  var speed = 5;

  function typeItOut () {
    if (i < txt.length) {
      document.getElementsByClassName('demo')[0].innerHTML += txt.charAt(i);
      i++;
      setTimeout(typeItOut, speed);
    }
  }

  setTimeout(typeItOut, 1800);
}

// toggle tabs on codeblock
window.addEventListener("load", function() {
  // get all tab_containers in the document
  var tabContainers = getAll(".tab__container");

  // bind click event to each tab container
  for (var i = 0; i < tabContainers.length; i++) {
    get('.tab__menu', tabContainers[i]).addEventListener("click", tabClick);
  }

  // each click event is scoped to the tab_container
  function tabClick (event) {
    var scope = event.currentTarget.parentNode;
    var clickedTab = event.target;
    var tabs = getAll('.tab', scope);
    var panes = getAll('.tab__pane', scope);
    var activePane = get(`.${clickedTab.getAttribute('data-tab')}`, scope);

    // remove all active tab classes
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].classList.remove('active');
    }

    // remove all active pane classes
    for (var i = 0; i < panes.length; i++) {
      panes[i].classList.remove('active');
    }

    // apply active classes on desired tab and pane
    clickedTab.classList.add('active');
    activePane.classList.add('active');
  }
});

//in page scrolling for documentaiton page
var btns = getAll('.js-btn');
var sections = getAll('.js-section');

function setActiveLink(event) {
  // remove all active tab classes
  for (var i = 0; i < btns.length; i++) {
    btns[i].classList.remove('selected');
  }

  event.target.classList.add('selected');
}

function smoothScrollTo(element, event) {
  setActiveLink(event);

  window.scrollTo({
    'behavior': 'smooth',
    'top': element.offsetTop - 20,
    'left': 0
  });
}

if (btns.length && sections.length > 0) {
// for (var i = 0; i<btns.length; i++) {
//   btns[i].addEventListener('click', function(event) {
//     smoothScrollTo(sections[i], event);
//   });
// }
  btns[0].addEventListener('click', function (event) {
    smoothScrollTo(sections[0], event);
  });

  btns[1].addEventListener('click', function (event) {
    smoothScrollTo(sections[1], event);
  });

  btns[2].addEventListener('click', function (event) {
    smoothScrollTo(sections[2], event);
  });

  btns[3].addEventListener('click', function (event) {
    smoothScrollTo(sections[3], event);
  });
}

// fix menu to page-top once user starts scrolling
window.addEventListener('scroll', function () {
  var docNav = get('.doc__nav > ul');

  if( docNav) {
    if (window.pageYOffset > 63) {
      docNav.classList.add('fixed');
    } else {
      docNav.classList.remove('fixed');
    }
  }
});

// responsive navigation
var topNav = get('.menu');
var icon = get('.toggle');

window.addEventListener('load', function(){
  function showNav() {
    if (topNav.className === 'menu') {
      topNav.className += ' responsive';
      icon.className += ' open';
    } else {
      topNav.className = 'menu';
      icon.classList.remove('open');
    }
  }
  icon.addEventListener('click', showNav);
});
