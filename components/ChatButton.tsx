"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useModal } from "@/context/ModalContext";
import ContactModal from "./ContactModal";

export default function ChatButton() {
  const { isContactModalOpen, openContactModal, closeContactModal } = useModal();

  return (
    <>
      <AnimatePresence>
        {/* Floating Chat Button */}
        {!isContactModalOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => openContactModal()}
            className="fixed bottom-6 right-6 z-40 rounded-full p-4 shadow-lg hover:shadow-xl transition-shadow"
            style={{
              background: "var(--accent)",
              width: "56px",
              height: "56px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            aria-label="Open chat"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Modal */}
      <ContactModal isOpen={isContactModalOpen} onClose={closeContactModal} />
    </>
  );
}
