import { Mail, Phone, MapPin } from "lucide-react";
import { InfoItem } from "./InfoItem";
import SocialLinks from "./SocialLinks";

export function InfoSection() {
  return (
    <div className=" flex flex-col space-y-7">
        <div className="space-y-8">
      <InfoItem
        icon={<Mail className="text-white w-6 h-6" />}
        title="Email"
        content="agumichael72@gmail.com"
      />
      <InfoItem
        icon={<Phone className="text-white w-6 h-6" />}
        title="Phone"
        content="+234 7035 0977 57"
      />
      <InfoItem
        icon={<MapPin className="text-white w-6 h-6" />}
        title="Location"
        content="Aba, Abia State, Nigeria"
      />
    </div>
    <div>
        <SocialLinks />
    </div>
    </div>
  );
}
