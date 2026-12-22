import {
  BoltIcon,
  BuildingOffice2Icon,
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  ClipboardDocumentCheckIcon,
  CodeBracketIcon,
  CodeBracketSquareIcon,
  CommandLineIcon,
  CpuChipIcon,
  CubeIcon,
  DocumentTextIcon,
  HeartIcon,
  LightBulbIcon,
  PresentationChartLineIcon,
  PuzzlePieceIcon,
  RocketLaunchIcon,
  ServerIcon,
  ShieldCheckIcon,
  SparklesIcon,
  SwatchIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";

// Explicit map keeps the bundle to the icons the data actually uses.
const ICONS = {
  BoltIcon,
  BuildingOffice2Icon,
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  ClipboardDocumentCheckIcon,
  CodeBracketIcon,
  CodeBracketSquareIcon,
  CommandLineIcon,
  CpuChipIcon,
  CubeIcon,
  DocumentTextIcon,
  HeartIcon,
  LightBulbIcon,
  PresentationChartLineIcon,
  PuzzlePieceIcon,
  RocketLaunchIcon,
  ServerIcon,
  ShieldCheckIcon,
  SparklesIcon,
  SwatchIcon,
  UsersIcon,
};

export const getIcon = (name, fallback = CommandLineIcon) =>
  ICONS[name] || fallback;

export { BuildingOffice2Icon };
