import DateTimePicker, { type DateTimePickerEvent } from "@react-native-community/datetimepicker";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Alert,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

type ProfileFormValues = {
  username: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  dob: string;
  motherName: string;
  fatherName: string;
};

const FIELDS: { key: keyof ProfileFormValues; label: string; placeholder: string }[] = [
  { key: "username", label: "Username", placeholder: "Enter username" },
  { key: "firstName", label: "First Name", placeholder: "Enter first name" },
  { key: "lastName", label: "Last Name", placeholder: "Enter last name" },
  { key: "phoneNumber", label: "Phone Number", placeholder: "Enter phone number" },
  { key: "dob", label: "DOB", placeholder: "DD/MM/YYYY" },
  { key: "motherName", label: "Mother Name", placeholder: "Enter mother name" },
  { key: "fatherName", label: "Father Name", placeholder: "Enter father name" },
];

export default function Profile() {
  const insets = useSafeAreaInsets();
  const [showDobPicker, setShowDobPicker] = useState(false);
  const [dobDate, setDobDate] = useState(new Date(2000, 0, 1));
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormValues>({
    mode: "onBlur",
    defaultValues: {
      username: "",
      firstName: "",
      lastName: "",
      phoneNumber: "",
      dob: "",
      motherName: "",
      fatherName: "",
    },
  });

  const onSubmit = (values: ProfileFormValues) => {
    Alert.alert("Submitted", `Profile saved for ${values.firstName} ${values.lastName}`);
  };

  const formatDate = (date: Date) => {
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <KeyboardAwareScrollView
        style={styles.container}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 120 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid
        extraScrollHeight={28}
        enableAutomaticScroll
      >
        <Text style={styles.title}>Profile</Text>
        <Text style={styles.subtitle}>Update your details</Text>

          {FIELDS.map((field) => (
            <View key={field.key} style={styles.group}>
              <Text style={styles.label}>{field.label}</Text>
              <Controller
                control={control}
                name={field.key}
                rules={{
                  required: `${field.label} is required`,
                  ...(field.key === "username"
                    ? { minLength: { value: 3, message: "Username must be at least 3 characters" } }
                    : {}),
                  ...(field.key === "phoneNumber"
                    ? {
                        pattern: {
                          value: /^[0-9]{10}$/,
                          message: "Phone number must be 10 digits",
                        },
                      }
                    : {}),
                }}
                render={({ field: controllerField }) =>
                  field.key === "dob" ? (
                    <>
                      <Pressable
                        style={[styles.input, styles.dateInput, errors[field.key] && styles.inputError]}
                        onPress={() => {
                          setShowDobPicker(true);
                        }}
                      >
                        <Text
                          style={[
                            styles.dateText,
                            !controllerField.value && styles.placeholderText,
                          ]}
                        >
                          {controllerField.value || field.placeholder}
                        </Text>
                      </Pressable>

                      {showDobPicker && (
                        <View style={styles.pickerWrap}>
                          <DateTimePicker
                            value={dobDate}
                            mode="date"
                            display={Platform.OS === "ios" ? "spinner" : "default"}
                            maximumDate={new Date()}
                            onChange={(event: DateTimePickerEvent, selectedDate?: Date) => {
                              if (Platform.OS === "android") {
                                setShowDobPicker(false);
                              }

                              if (event.type === "set" && selectedDate) {
                                setDobDate(selectedDate);
                                controllerField.onChange(formatDate(selectedDate));
                                controllerField.onBlur();
                              }
                            }}
                          />

                          {Platform.OS === "ios" && (
                            <Pressable
                              style={styles.doneButton}
                              onPress={() => {
                                setShowDobPicker(false);
                                controllerField.onBlur();
                              }}
                            >
                              <Text style={styles.doneText}>Done</Text>
                            </Pressable>
                          )}
                        </View>
                      )}
                    </>
                  ) : (
                    <TextInput
                      style={[styles.input, errors[field.key] && styles.inputError]}
                      placeholder={field.placeholder}
                      placeholderTextColor="#8FA0AE"
                      value={controllerField.value}
                      onChangeText={controllerField.onChange}
                      onBlur={controllerField.onBlur}
                      autoCapitalize={field.key === "username" ? "none" : "words"}
                      keyboardType={field.key === "phoneNumber" ? "number-pad" : "default"}
                    />
                  )
                }
              />
              {errors[field.key] && <Text style={styles.errorText}>{errors[field.key]?.message}</Text>}
            </View>
          ))}

        <Pressable style={styles.submitButton} onPress={handleSubmit(onSubmit)} disabled={isSubmitting}>
          <Text style={styles.submitText}>{isSubmitting ? "Submitting..." : "Submit"}</Text>
        </Pressable>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#EDF1F4",
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 18,
    paddingBottom: 32,
  },
  title: {
    color: "#1E2A33",
    fontSize: 28,
    fontWeight: "700",
  },
  subtitle: {
    marginTop: 4,
    marginBottom: 18,
    color: "#647786",
    fontSize: 15,
  },
  group: {
    marginBottom: 14,
  },
  label: {
    marginBottom: 6,
    color: "#2D3D48",
    fontSize: 14,
    fontWeight: "600",
  },
  input: {
    height: 48,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD6DE",
    borderRadius: 10,
    paddingHorizontal: 12,
    color: "#1E2A33",
  },
  dateInput: {
    justifyContent: "center",
  },
  dateText: {
    color: "#1E2A33",
    fontSize: 15,
  },
  placeholderText: {
    color: "#8FA0AE",
  },
  pickerWrap: {
    marginTop: 8,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#CBD6DE",
    padding: 8,
  },
  doneButton: {
    alignSelf: "flex-end",
    marginTop: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: "#4B5FD1",
  },
  doneText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 13,
  },
  inputError: {
    borderColor: "#D32F2F",
  },
  errorText: {
    marginTop: 6,
    color: "#D32F2F",
    fontSize: 12,
  },
  submitButton: {
    marginTop: 8,
    height: 50,
    borderRadius: 12,
    backgroundColor: "#4B5FD1",
    alignItems: "center",
    justifyContent: "center",
  },
  submitText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
