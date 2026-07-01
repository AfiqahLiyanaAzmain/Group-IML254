#!/bin/bash
# Usage: source _header.sh; header "Page Title" "active-link-href"
header() {
  cat << HEADER
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN"
  "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en" lang="en">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="Daily Brew – Specialty coffee shop offering freshly brewed beverages, homemade pastries, and a warm welcoming atmosphere." />
  <meta name="keywords" content="coffee shop, daily brew, specialty coffee, cafe, espresso, latte, pastries, Kuala Lumpur" />
  <meta name="author" content="IML254 Group Project" />
  <title>Daily Brew | $1</title>
  <link rel="stylesheet" type="text/css" href="css/style.css" />
</head>
<body>
<div class="announcement-bar">☕ New: Salted Caramel Cold Brew &nbsp;|&nbsp; <a href="loyalty.html">Loyalty Programme</a> — 10th coffee FREE!</div>
<header id="site-header">
  <div class="header-inner">
    <a href="index.html" class="logo-area">
      <span class="logo-icon">☕</span>
      <span class="logo-text">Daily Brew<span>Est. 2018 &bull; Specialty Coffee</span></span>
    </a>
    <button id="hamburger" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
    <nav id="main-nav" aria-label="Main navigation">
      <ul>
        <li><a href="index.html">Home</a></li>
        <li><a href="about.html">About</a></li>
        <li><a href="menu.html">Menu ▾</a>
          <ul>
            <li><a href="menu.html">Full Menu</a></li>
            <li><a href="menu-drinks.html">Drinks</a></li>
            <li><a href="menu-food.html">Food &amp; Pastries</a></li>
          </ul>
        </li>
        <li><a href="reservation.html">Reserve</a></li>
        <li><a href="gallery.html">Gallery</a></li>
        <li><a href="events.html">Events</a></li>
        <li><a href="loyalty.html">Loyalty</a></li>
        <li><a href="blog.html">Blog</a></li>
        <li><a href="contact.html">More ▾</a>
          <ul>
            <li><a href="contact.html">Contact</a></li>
            <li><a href="faq.html">FAQ</a></li>
            <li><a href="careers.html">Careers</a></li>
            <li><a href="feedback.html">Feedback</a></li>
          </ul>
        </li>
      </ul>
    </nav>
  </div>
</header>
HEADER
}
