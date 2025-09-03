import React from 'react';
import { Modal, View, Text, Button, StyleSheet } from 'react-native';

const ConfirmModal = ({ visible, onConfirm, onCancel }) => {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text>Are you sure you want to clear all data?</Text>
          <View style={styles.buttons}>
            <Button title="Yes" onPress={onConfirm} color="red" />
            <Button title="No" onPress={onCancel} />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  modal: { backgroundColor: 'white', padding: 20, borderRadius: 10, alignItems: 'center' },
  buttons: { flexDirection: 'row', marginTop: 10, justifyContent: 'space-around', width: '100%' },
});

export default ConfirmModal;