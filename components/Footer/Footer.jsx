import React from 'react';
import Link from 'next/link';
import { blogsData } from '@/lib/blogsData';

function formatBlogDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  return `${months[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}

export default function Footer() {
  const recentBlogs = Array.isArray(blogsData) ? blogsData.slice(0, 3) : [];
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid">
            {/* 1. About */}
            <div className="single-widget footer-about">
              <div className="footer-logo">
                <Link href="/" title="13 Dreams Consultants">
                  <img

                    src="/img/logo.webp"
                    alt="13 Dreams Consultants Logo White"
                    width={835}
                    height={142}
                    loading="lazy"
                    style={{ width: '220px', maxWidth: '100%', height: 'auto', backgroundColor: 'white', padding: '10px', borderRadius: '10px' }}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/img/logo.webp';
                    }}
                  />
                </Link>
              </div>
              <div className="footer-widget-about-description">
                <p>
                  We are one of the trusted, reliable, cost effective and transparent study overseas and immigration consultants.
                </p>
              </div>
              <div className="social">
                <ul className="social-icons">
                  <li>
                    <a href="https://www.facebook.com/13Dreamsconsultants" target="_blank" rel="noopener noreferrer" title="Facebook">
                      <i className="fa-brands fa-facebook-f"></i>
                    </a>
                  </li>
                  <li>
                    <a href="https://www.instagram.com/13dreamsconsultants/" target="_blank" rel="noopener noreferrer" title="Instagram">
                      <i className="fa-brands fa-instagram"></i>
                    </a>
                  </li>
                  <li>
                    <a href="https://www.youtube.com/channel/UC2ysHlAkujP6vUzpn7ZE-tA/featured" target="_blank" rel="noopener noreferrer" title="YouTube">
                      <i className="fa-brands fa-youtube"></i>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* 2. Quick Links */}
            <div className="single-widget f-link">
              <h3 className="widget-title">Quick Links</h3>
              <ul className="links">
                <li><Link href="/apply" > Apply Online</Link></li>
                <li><Link href="/study-abroad">Study Abroad Guide</Link></li>
                <li><Link href="/student-visa">Student Visa Assistance</Link></li>
                <li><Link href="/ielts-coaching-bareilly">IELTS Coaching Bareilly</Link></li>
                <li><Link href="/study-abroad-consultants-khatima">Khatima Branch</Link></li>
                <li><Link href="/universities">Top Universities</Link></li>
                <li><Link href="/courses">In-Demand Courses</Link></li>
                <li><Link href="/countries">Destinations</Link></li>
                <li><Link href="/service">Our Services</Link></li>
                <li><Link href="/about-us">About Us</Link></li>
                <li><Link href="/contact">Contact Us</Link></li>
              </ul>
            </div>

            {/* 3. Blog Page */}
            <div className="single-widget footer-news">
              <h3 className="widget-title">Latest Blogs</h3>
              {recentBlogs.map((blog) => (
                <div key={blog.slug} className="single-f-news">
                  <div className="post-thumb">
                    <Link href={`/blog/${blog.slug}`} title={blog.title}>
                      <img
                        src={
                          blog.image?.includes('/image/upload/')
                            ? blog.image.replace('/image/upload/', '/image/upload/f_auto,q_auto,w_128,h_128,c_fill/')
                            : blog.image
                        }
                        alt={blog.title}
                        width={64}
                        height={64}
                        loading="lazy"
                        decoding="async"
                      />
                    </Link>
                  </div>
                  <div className="content">
                    <p className="post-meta">
                      <i className="fa-regular fa-clock"></i> {formatBlogDate(blog.publishedAt)}
                    </p>
                    <h4 className="title">
                      <Link href={`/blog/${blog.slug}`} title={blog.title}>
                        {blog.title}
                      </Link>
                    </h4>
                  </div>
                </div>
              ))}
            </div>

            {/* 4. Contact */}
            <div className="single-widget footer_contact">
              <h3 className="widget-title">Contact</h3>
              <p style={{ fontSize: '13px', lineHeight: '1.6', marginBottom: '15px' }}>
                We are World's reputed Visa Specialist and are assisting aspirants in fulfilling their dreams of migrating and settling abroad for more than a decade.
              </p>
              <ul className="address-widget-list">
                <li>
                  <i className="fa fa-phone"></i>
                  <div>
                    <a
                      href="tel:+918445495805"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block py-2 leading-none"
                    >+91 84454 95805 (Bareilly)</a>
                    <br />
                    <a
                      href="tel:+919520667842"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block py-2 leading-none"
                    >+91 95206 67842 (Khatima)</a>
                  </div>
                </li>
                <li>
                  <i className="fa fa-envelope"></i>
                  <a href="mailto:contact@13dreamsconsultants.com">contact@13dreamsconsultants.com</a>
                </li>
                <li>
                  <i className="fa-solid fa-location-dot"></i>
                  <span>Near Toll Plaza, Nanakmatta–Khatima Road, Banusi, Khatima, Uttarakhand – 262308</span>
                </li>
                <li>
                  <i className="fa-solid fa-location-dot"></i>
                  <span>Luthra Tower 2nd Floor C 56, Opp. LIC Office, Ekta Nagar, Bareilly, UP - 243122</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="copyright">
        <div className="container">
          <p>
            2026 © Copyright <Link href="/">13 Dreams Consultants</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
