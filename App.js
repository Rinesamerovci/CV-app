import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ScrollView, Linking, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function App() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768; // nëse ekrani është më i vogël se 768px, përdor formatin vertikal

  return (
    <LinearGradient colors={['#f7fff8', '#d8f3dc']} style={styles.background}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={[styles.cvContainer, { flexDirection: isMobile ? 'column' : 'row' }]}>

          {/* Left Column */}
          <View style={[styles.leftColumn, { width: isMobile ? '100%' : '35%' }]}>
            <Image
  source={require('./images/foto1.jpg')}
  style={styles.image}
/>
            <Text style={styles.name}>Rinesa Merovci</Text>
            <Text style={styles.role}>Computer Science Student</Text>

            <View style={styles.sectionLeft}>
              <Text style={styles.sectionTitle}>Personal Info</Text>
              <Text style={styles.text}>📍 Vushtrri, Kosovo</Text>
              <Text style={styles.text}>📧 rinesa.merovci@umib.net</Text>
              <Text style={styles.text}>📞 043961401</Text>
            </View>

            <View style={styles.sectionLeft}>
              <Text style={styles.sectionTitle}>Languages</Text>
              <Text style={styles.text}>• Albanian (Native)</Text>
              <Text style={styles.text}>• English (Fluent)</Text>
              <Text style={styles.text}>• Turkish (Fluent)</Text>
              <Text style={styles.text}>• German (Good)</Text>
            </View>

            <View style={styles.sectionLeft}>
              <Text style={styles.sectionTitle}>Connect</Text>
              <Text style={styles.link} onPress={() => Linking.openURL('https://www.linkedin.com/')}>🔗 LinkedIn</Text>
              <Text style={styles.link} onPress={() => Linking.openURL('https://github.com/')}>🐙 GitHub</Text>
            </View>
          </View>

          {/* Right Column */}
          <View style={[styles.rightColumn, { width: isMobile ? '100%' : '65%' }]}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Profile</Text>
              <Text style={styles.text}>
                I am a dedicated and motivated Computer Science student at the University of “Isa Boletini” in Mitrovicë. 
                Passionate about web development, backend programming, and machine learning, I continuously strive to enhance 
                my skills and contribute to innovative projects. I am eager to learn, collaborate, and develop high-quality solutions.
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Skills</Text>
              <Text style={styles.text}>💻 Programming: C#, Python, HTML/CSS, JavaScript</Text>
              <Text style={styles.text}>🗄️ Databases: MySQL, MongoDB</Text>
              <Text style={styles.text}>🎨 Design: UI/UX Design</Text>
              <Text style={styles.text}>🤖 Machine Learning: PyTorch</Text>
              <Text style={styles.text}>🧠 Problem Solving & Teamwork</Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Education</Text>
              <Text style={styles.text}>🏫 Gymnasium “Eqrem Qabej”, Vushtrri — Natural Sciences</Text>
              <Text style={styles.text}>🎓 University “Isa Boletini”, Mitrovicë — Computer Science & Engineering</Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Certifications</Text>
              <Text style={styles.text}>• Prishtine Rea – Web Development & Cloud Computing</Text>
              <Text style={styles.text}>• ICT – Web Development</Text>
              <Text style={styles.text}>• Speex – Backend Development</Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Experience</Text>
              <Text style={styles.text}>• Student Projects: Web & Mobile Development</Text>
              <Text style={styles.text}>• Focus: Frontend design, database structure, ML integration</Text>
            </View>
          </View>
        </View>

        <StatusBar style="dark" />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    padding: 20,
    alignItems: 'center',
  },
  cvContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 5,
    width: '100%',
    maxWidth: 950, // kufizim për ekrane të mëdha
  },
  leftColumn: {
    backgroundColor: '#d8f3dc',
    alignItems: 'center',
    padding: 20,
  },
  rightColumn: {
    padding: 25,
    backgroundColor: '#fff',
  },
  image: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 3,
    borderColor: '#95d5b2',
    marginBottom: 15,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1b4332',
  },
  role: {
    fontSize: 16,
    color: '#40916c',
    marginBottom: 20,
  },
  sectionLeft: {
    width: '100%',
    marginBottom: 18,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2d6a4f',
    marginBottom: 8,
  },
  text: {
    fontSize: 15,
    color: '#333',
    marginVertical: 2,
    lineHeight: 20,
  },
  link: {
    color: '#1b4332',
    fontSize: 16,
    marginVertical: 3,
    textDecorationLine: 'underline',
  },
});
