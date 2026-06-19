"use client";

import {
  Brain,
  MapPin,
  Route,
  Clock,
  Music,
  Thermometer,
  ShieldCheck,
  Navigation,
  Share2,
  Bell,
  MessageCircle,
  Zap,
  Users,
  Send,
  Calendar,
  Repeat,
  Filter,
  Car,
  CreditCard,
  UserCheck,
  ScanFace,
  BadgeCheck,
  Star,
  Gauge,
  Settings,
} from "lucide-react";
import { FeatureDetail } from "./feature-detail";

export function FeatureDetails() {
  return (
    <div>
      {/* Divider */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="h-px bg-border" />
      </div>

      {/* 1. Smart Ride Matching */}
      <FeatureDetail
        id="feature-matching"
        label="Smart Matching"
        title={
          <>
            Smart matching that{" "}
            <span className="gradient-text">gets your vibe</span>
          </>
        }
        description="Our intelligent algorithm doesn't just match routes — it matches people. Set your preferences for music, temperature, smoking, and companion gender, and we'll group you with riders who share your comfort zone."
        highlights={[
          { icon: Brain, text: "DBSCAN clustering groups riders by route proximity, timing flexibility, and personal preferences automatically" },
          { icon: Music, text: "Choose your vibe — soft music, loud beats, or peaceful silence. We match you accordingly" },
          { icon: Thermometer, text: "AC lover or windows-down person? Set your climate preference and ride in comfort" },
          { icon: Route, text: "Smart route optimization ensures minimal detours and fastest pickup sequences" },
        ]}
        screenshotSrc="/screenshots/smart-matching.png"
        screenshotAlt="Smart Matching Screen"
      />

      <div className="max-w-6xl mx-auto px-6">
        <div className="h-px bg-border" />
      </div>

      {/* 2. Live Tracking */}
      <FeatureDetail
        id="feature-tracking"
        label="Live Tracking"
        title={
          <>
            Know exactly where{" "}
            <span className="gradient-text">your ride is</span>
          </>
        }
        description="Real-time GPS tracking keeps you informed at every step. Watch your driver approach on the map, get live ETAs, and share your trip with friends and family for peace of mind."
        highlights={[
          { icon: Navigation, text: "Live driver location on an interactive map with real-time position updates" },
          { icon: Clock, text: "Dynamic ETA and distance calculations that update as your driver moves" },
          { icon: Bell, text: "Status notifications — on the way, picking others, arriving soon, arrived" },
          { icon: Share2, text: "Share your live trip status with trusted contacts for added safety" },
        ]}
        screenshotSrc="/screenshots/live-tracking.png"
        screenshotAlt="Live Tracking Screen"
        reverse
      />

      <div className="max-w-6xl mx-auto px-6">
        <div className="h-px bg-border" />
      </div>

      {/* 3. Group Chat */}
      <FeatureDetail
        id="feature-chat"
        label="Group Chat"
        title={
          <>
            Coordinate with your{" "}
            <span className="gradient-text">ride group</span>
          </>
        }
        description="Every ride comes with its own group chat. Coordinate pickup spots, share updates, and connect with your co-riders before you even meet. Quick actions make communication effortless."
        highlights={[
          { icon: MessageCircle, text: "Dedicated group chat for every ride with member avatars and real-time messaging" },
          { icon: Zap, text: "Quick actions — tap to send 'I've arrived', 'Running late', or 'Ready to go'" },
          { icon: Users, text: "See all group members with profile pictures and ride status at a glance" },
          { icon: Send, text: "Typing indicators and read receipts so you always know what's happening" },
        ]}
        screenshotSrc="/screenshots/group-chat.png"
        screenshotAlt="Group Chat Screen"
      />

      <div className="max-w-6xl mx-auto px-6">
        <div className="h-px bg-border" />
      </div>

      {/* 4. Schedule & Recurring Rides */}
      <FeatureDetail
        id="feature-schedule"
        label="Schedule"
        title={
          <>
            Set it once,{" "}
            <span className="gradient-text">ride every day</span>
          </>
        }
        description="Daily commuter? Set up recurring ride schedules for your regular routes. Pick your days, set your departure time, and let Carvaan automatically match you with fellow commuters each day."
        highlights={[
          { icon: Calendar, text: "Create recurring schedules with specific days — Monday through Friday, or any combo" },
          { icon: Repeat, text: "Auto-matching finds compatible commuters on your route every scheduled day" },
          { icon: Filter, text: "Browse other schedules by location, day, and time to find the perfect carpool" },
          { icon: Gauge, text: "Pause, activate, or modify your schedule anytime with a single tap" },
        ]}
        screenshotSrc="/screenshots/schedule.png"
        screenshotAlt="Schedule Screen"
        reverse
      />

      <div className="max-w-6xl mx-auto px-6">
        <div className="h-px bg-border" />
      </div>

      {/* 5. Driver Dashboard */}
      <FeatureDetail
        id="feature-driver"
        label="Drive & Earn"
        title={
          <>
            Got a car?{" "}
            <span className="gradient-text">Start earning</span>
          </>
        }
        description="Register as a driver, add your vehicle, and start offering rides to fellow students on your daily route. Manage passenger requests, control your seats, and earn while you commute."
        highlights={[
          { icon: Car, text: "Post rides with pickup/dropoff locations, departure time, available seats, and fare" },
          { icon: MapPin, text: "Full trip flow — start trip, pick up passengers, complete ride with one-tap controls" },
          { icon: CreditCard, text: "Set your fare and let the app automatically split costs among all passengers" },
          { icon: Settings, text: "Manage your vehicle details — make, model, year, color, and license plate" },
        ]}
        screenshotSrc="/screenshots/drive-and-earn.png"
        screenshotAlt="Driver Dashboard Screen"
      />

      <div className="max-w-6xl mx-auto px-6">
        <div className="h-px bg-border" />
      </div>

      {/* 6. Verification & Trust */}
      <FeatureDetail
        id="feature-verification"
        label="Trust & Safety"
        title={
          <>
            Verified students,{" "}
            <span className="gradient-text">trusted rides</span>
          </>
        }
        description="Every Carvaan user goes through a multi-step verification process. University ID scanning, CNIC verification, and face matching ensure that you're always riding with real, verified students."
        highlights={[
          { icon: ScanFace, text: "Automated face matching compares your selfie against your university ID photo" },
          { icon: ShieldCheck, text: "Multi-step verification — university ID front/back, CNIC, and live face scan" },
          { icon: BadgeCheck, text: "Earn a verified badge and unlock priority matching and premium features" },
          { icon: Star, text: "Rating system lets you build trust over time with every completed ride" },
        ]}
        screenshotSrc="/screenshots/verified.png"
        screenshotAlt="Verification Screen"
        reverse
      />
    </div>
  );
}
