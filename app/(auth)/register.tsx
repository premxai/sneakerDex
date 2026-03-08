import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Link } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../src/hooks/useAuth';

export default function RegisterScreen() {
  const { signUp } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!email || !password) { Alert.alert('Error', 'Please fill all fields'); return; }
    if (password !== confirm) { Alert.alert('Error', 'Passwords do not match'); return; }
    if (password.length < 8) { Alert.alert('Error', 'Password must be at least 8 characters'); return; }

    setLoading(true);
    const error = await signUp(email.trim(), password);
    if (error) {
      Alert.alert('Sign Up Failed', error.message);
    } else {
      Alert.alert('Check your email', 'We sent you a confirmation link.');
    }
    setLoading(false);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#0a0a0a' }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <View style={{ flex: 1, padding: 28, justifyContent: 'center' }}>

          <View style={{ alignItems: 'center', marginBottom: 40 }}>
            <Text style={{ fontSize: 52, marginBottom: 8 }}>👟</Text>
            <Text style={{ color: '#fff', fontSize: 26, fontWeight: '900', letterSpacing: -0.5 }}>
              Create Account
            </Text>
            <Text style={{ color: '#555', fontSize: 14, marginTop: 4 }}>
              Start your digital sneaker collection
            </Text>
          </View>

          <View style={{ gap: 14 }}>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Email"
              placeholderTextColor="#555"
              keyboardType="email-address"
              autoCapitalize="none"
              style={inputStyle}
            />
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Password (min 8 chars)"
              placeholderTextColor="#555"
              secureTextEntry
              style={inputStyle}
            />
            <TextInput
              value={confirm}
              onChangeText={setConfirm}
              placeholder="Confirm Password"
              placeholderTextColor="#555"
              secureTextEntry
              style={inputStyle}
            />

            <TouchableOpacity onPress={handleRegister} disabled={loading} style={{ marginTop: 8 }}>
              <LinearGradient
                colors={['#4361ee', '#3a0ca3']}
                style={{
                  borderRadius: 14,
                  paddingVertical: 16,
                  alignItems: 'center',
                  opacity: loading ? 0.7 : 1,
                }}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700' }}>Create Account</Text>
                )}
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <View style={{ alignItems: 'center', marginTop: 28 }}>
            <Text style={{ color: '#555', fontSize: 14 }}>
              Already have an account?{' '}
              <Link href="/(auth)/login" style={{ color: '#4361ee', fontWeight: '600' }}>
                Sign In
              </Link>
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const inputStyle = {
  backgroundColor: '#141414',
  borderWidth: 1,
  borderColor: '#2a2a2a',
  borderRadius: 12,
  paddingHorizontal: 16,
  paddingVertical: 14,
  color: '#fff' as const,
  fontSize: 15,
};
