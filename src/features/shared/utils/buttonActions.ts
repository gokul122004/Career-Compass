import toast from 'react-hot-toast';
import { useSettingsStore } from '../stores/settingsStore';

export const useButtonActions = () => {
  const { addUnreadNotification } = useSettingsStore();

  const showComingSoon = (feature: string) => {
    toast(`🚧 ${feature} coming soon!`);
  };

  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'upload-resume':
        showComingSoon('Resume Upload');
        break;
      case 'analyze-jd':
        showComingSoon('Job Description Analysis');
        break;
      // Add more cases as needed
      default:
        toast('Action triggered!');
    }
  };

  const simulateNotification = () => {
    addUnreadNotification(1);
    toast('New notification added!');
  };

  return {
    showComingSoon,
    handleQuickAction,
    simulateNotification,
  };
};