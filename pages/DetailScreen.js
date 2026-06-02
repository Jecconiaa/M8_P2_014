export default function DetailScreen({ route }) {
  const { dataPresensi } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{dataPresensi.kodeMk || 'Tanpa Kode Matkul'}</Text>
        
        <View style={styles.row}>
          <Text style={styles.label}>Tanggal:</Text>
          <Text style={styles.value}>{dataPresensi.date}</Text>
        </View>
        
        <View style={styles.row}>
          <Text style={styles.label}>Status:</Text>
          <Text style={[
            styles.value, 
            dataPresensi.status === 'Present' ? styles.present : 
            dataPresensi.status === 'Late' ? styles.late : styles.absent
          ]}>
            {dataPresensi.status}
          </Text>
        </View>
        
        <View style={styles.row}>
          <Text style={styles.label}>Ruangan:</Text>
          <Text style={styles.value}>{dataPresensi.ruangan}</Text> 
        </View>
        
        <View style={styles.row}>
          <Text style={styles.label}>Dosen Pengampu:</Text>
          {/* 2. Ditambahkan fallback string jika nilainya null dari API */}
          <Text style={styles.value}>{dataPresensi.dosenPengampu || 'Belum Ada Dosen'}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}