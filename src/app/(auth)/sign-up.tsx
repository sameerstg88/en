import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenBackground } from '@/components/screen-background';
import { EmbodyAssets, EmbodyColors } from '@/constants/theme';

export default function SignUpScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { role } = useLocalSearchParams<{ role?: string }>();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(true);

  const roleLabel = role === 'organization' ? 'Organization' : 'Volunteer';
  const title = role === 'organization' ? 'Become an Organization' : 'Become a Volunteer';
  const subtitle =
    role === 'organization'
      ? 'Create events and manage volunteers'
      : 'Step in, contribute, and make real change';

  const handleSignUp = () => {
    // Navigate to registration step 1
    router.push({ pathname: '/(auth)/register', params: { role: role ?? 'volunteer' } });
  };

  return (
    <ScreenBackground>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 24 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Logo */}
        <Image
          source={{ uri: EmbodyAssets.logoLight }}
          style={styles.logo}
          contentFit="contain"
        />

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>

        {/* Role indicator */}
        <View style={styles.roleRow}>
          <Text style={styles.roleText}>Signing up as {roleLabel}</Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.changeLink}>Change</Text>
          </TouchableOpacity>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <FloatingLabelInput label="Name" placeholder="Enter full name" value={name} onChangeText={setName} />
          <FloatingLabelInput
            label="Email"
            placeholder="Enter email address"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <FloatingLabelInput
            label="Password"
            placeholder="Enter password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            rightIcon={
              <TouchableOpacity onPress={() => setShowPassword((v) => !v)}>
                <Image source={{ uri: EmbodyAssets.eyeIcon }} style={styles.eyeIcon} contentFit="contain" />
              </TouchableOpacity>
            }
          />
          <FloatingLabelInput
            label="Confirm Password"
            placeholder="Enter password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!showConfirm}
            rightIcon={
              <TouchableOpacity onPress={() => setShowConfirm((v) => !v)}>
                <Image source={{ uri: EmbodyAssets.eyeIcon }} style={styles.eyeIcon} contentFit="contain" />
              </TouchableOpacity>
            }
          />
        </View>

        {/* Terms checkbox */}
        <TouchableOpacity
          style={styles.termsRow}
          onPress={() => setAgreed((v) => !v)}
          activeOpacity={0.7}
        >
          <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
            {agreed && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <Text style={styles.termsText}>
            By signing up you agree to the{' '}
            <Text style={styles.termsLink}>Terms</Text>
            {' & '}
            <Text style={styles.termsLink}>Privacy policy.</Text>
          </Text>
        </TouchableOpacity>

        {/* Sign Up button */}
        <TouchableOpacity style={styles.signUpBtn} onPress={handleSignUp} activeOpacity={0.85}>
          <Text style={styles.signUpBtnText}>Sign Up</Text>
        </TouchableOpacity>

        {/* Social sign-up */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>Or sign up with</Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialBtn} activeOpacity={0.8}>
            <Image source={{ uri: EmbodyAssets.appleIcon }} style={styles.socialIcon} contentFit="contain" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn} activeOpacity={0.8}>
            <Image source={{ uri: EmbodyAssets.googleIcon }} style={styles.socialIcon} contentFit="contain" />
          </TouchableOpacity>
        </View>

        {/* Login link */}
        <Text style={styles.loginText}>
          Already have an account?{'  '}
          <Text style={styles.loginLink}>Login.</Text>
        </Text>
      </ScrollView>
    </ScreenBackground>
  );
}

// Floating label input component
interface FloatingLabelInputProps {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address';
  autoCapitalize?: 'none' | 'sentences';
  rightIcon?: React.ReactNode;
}

function FloatingLabelInput({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  keyboardType,
  autoCapitalize,
  rightIcon,
}: FloatingLabelInputProps) {
  return (
    <View style={inputStyles.wrapper}>
      {/* Floating label */}
      <View style={inputStyles.labelBg}>
        <Text style={inputStyles.label}>{label}</Text>
      </View>
      {/* Input border + field */}
      <View style={inputStyles.inputBox}>
        <TextInput
          style={inputStyles.input}
          placeholder={placeholder}
          placeholderTextColor={EmbodyColors.darkLight}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
        />
        {rightIcon && <View style={inputStyles.rightIcon}>{rightIcon}</View>}
      </View>
    </View>
  );
}

const inputStyles = StyleSheet.create({
  wrapper: {
    width: '100%',
    height: 68,
  },
  labelBg: {
    position: 'absolute',
    top: 0,
    left: 24,
    zIndex: 1,
    backgroundColor: '#FFFADE',
    borderRadius: 4,
    paddingHorizontal: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
    color: EmbodyColors.primary,
  },
  inputBox: {
    position: 'absolute',
    top: 14,
    left: 0,
    right: 0,
    height: 54,
    borderRadius: 10,
    borderWidth: 0.5,
    borderColor: EmbodyColors.darkBorder,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  input: {
    flex: 1,
    fontSize: 12,
    fontWeight: '500',
    color: EmbodyColors.dark,
    height: '100%',
  },
  rightIcon: {
    marginLeft: 8,
  },
});

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  logo: {
    width: 163,
    height: 40,
    marginBottom: 18,
  },
  header: {
    width: '100%',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: EmbodyColors.dark,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '500',
    color: EmbodyColors.darkMid,
    textAlign: 'center',
    lineHeight: 24,
  },
  roleRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  roleText: {
    fontSize: 14,
    fontWeight: '500',
    color: EmbodyColors.dark,
  },
  changeLink: {
    fontSize: 14,
    fontWeight: '600',
    color: EmbodyColors.blue,
  },
  form: {
    width: '100%',
    gap: 12,
    marginBottom: 16,
  },
  eyeIcon: {
    width: 24,
    height: 24,
  },
  termsRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: EmbodyColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  checkboxChecked: {
    backgroundColor: EmbodyColors.primary,
    borderColor: EmbodyColors.primary,
  },
  checkmark: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
    lineHeight: 14,
  },
  termsText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '500',
    color: EmbodyColors.darkMid,
    lineHeight: 18,
  },
  termsLink: {
    fontWeight: '700',
    color: EmbodyColors.primary,
  },
  signUpBtn: {
    width: '100%',
    height: 54,
    borderRadius: 20,
    backgroundColor: EmbodyColors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  signUpBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: EmbodyColors.dark,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    width: '100%',
    marginBottom: 12,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: EmbodyColors.darkFaint,
  },
  dividerText: {
    fontSize: 12,
    fontWeight: '500',
    color: EmbodyColors.darkMid,
  },
  socialRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  socialBtn: {
    width: 56,
    height: 56,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: EmbodyColors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.01)',
  },
  socialIcon: {
    width: 24,
    height: 24,
  },
  loginText: {
    fontSize: 16,
    fontWeight: '500',
    color: EmbodyColors.darkMid,
    textAlign: 'center',
  },
  loginLink: {
    fontWeight: '600',
    color: EmbodyColors.primary,
  },
});
