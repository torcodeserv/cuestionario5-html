// Respuestas correctas
        const correctAnswers = {
            q1: 'b', // B. 
            q2: 'c', // C.
            q3: 'c', // C.
            q4: 'c', // C.
            q5: 'c', // C.
            q6: 'b' // B.
        };

        let userAnswers = {};
        let finalScore = 0;
        let totalQuestions = 6;

        // Añadir efecto de selección a las opciones
        document.addEventListener('DOMContentLoaded', function() {
            const radioButtons = document.querySelectorAll('input[type="radio"]');
            
            radioButtons.forEach(radio => {
                radio.addEventListener('change', function() {
                    // Remover selección anterior
                    const questionName = this.name;
                    const allLabels = document.querySelectorAll(`input[name="${questionName}"]`);
                    
                    allLabels.forEach(input => {
                        input.closest('label').classList.remove('selected');
                    });
                    
                    // Añadir selección actual
                    this.closest('label').classList.add('selected');
                    
                    // Guardar respuesta
                    userAnswers[questionName] = this.value;
                });
            });
        });

        function gradeQuiz() {
            // Obtener el nombre del estudiante
            const studentName = document.getElementById('studentName').value.trim();
            
            // Verificar que se haya ingresado el nombre del estudiante
            if (!studentName) {
                alert('⚠️ Por favor, ingresa el nombre del estudiante.');
                document.getElementById('studentName').focus();
                return;
            }
            
            // Verificar que todas las preguntas estén respondidas
            if (Object.keys(userAnswers).length < totalQuestions) {
                alert('⚠️ Por favor, responde todas las preguntas antes de calificar.');
                return;
            }

            // Calcular puntuación
            let score = 0;
            
            for (let question in correctAnswers) {
                if (userAnswers[question] === correctAnswers[question]) {
                    score++;
                }
            }

            finalScore = score;
            const percentage = Math.round((score / totalQuestions) * 100);
            const passed = percentage >= 70; // 70% para aprobar

            // Mostrar resultados
            document.getElementById('quiz').style.display = 'none';
            document.getElementById('results').style.display = 'block';

            const scoreElement = document.getElementById('score');
            const gradeInfoElement = document.getElementById('gradeInfo');

            scoreElement.innerHTML = `${score}/${totalQuestions} (${percentage}%)`;
            scoreElement.className = `score ${passed ? 'passed' : 'failed'}`;

            if (passed) {
                gradeInfoElement.innerHTML = '🎉 ¡APROBADO! Excelente conocimiento de HTML';
                gradeInfoElement.className = 'grade-info grade-passed';
            } else {
                gradeInfoElement.innerHTML = '😔 NO APROBADO. Necesitas repasar más conceptos de HTML';
                gradeInfoElement.className = 'grade-info grade-failed';
            }

            // Scroll to results
            document.getElementById('results').scrollIntoView({ 
                behavior: 'smooth' 
            });
        }

        function downloadResults() {
            // Obtener el nombre del estudiante
            const studentName = document.getElementById('studentName').value.trim();
            
            // Verificar que se haya ingresado el nombre del estudiante
            if (!studentName) {
                alert('⚠️ Por favor, ingresa el nombre del estudiante antes de descargar los resultados.');
                document.getElementById('studentName').focus();
                return;
            }
            
            const score = finalScore;
            const percentage = Math.round((score / totalQuestions) * 100);
            const passed = percentage >= 70;
            const date = new Date().toLocaleDateString('es-ES');
            
            // Usar jsPDF para crear un PDF
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();
            
            // Cargar la imagen del logo
            const logoImg = new Image();
            logoImg.src = './IMG/Logo.png';
            
            // Función para continuar después de cargar la imagen
            logoImg.onload = function() {
                // Agregar logo al PDF (tamaño reducido y alineado con el título)
                const imgWidth = 15; // Ancho reducido de la imagen en el PDF
                const imgHeight = (logoImg.height * imgWidth) / logoImg.width; // Mantener proporción
                doc.addImage(logoImg, 'PNG', 20, 6, imgWidth, imgHeight); // Posición Y ajustada de 12 a 8 para subir la imagen
                
                // Configuración de estilos
                doc.setFont('helvetica', 'bold');
                doc.setFontSize(16);
                doc.setTextColor(0, 0, 0);
                
                // Título (ajustado para quedar en la misma línea que el logo)
                doc.text('CUESTIONARIO DE EVALUACIÓN - HTML', 100, 20, { align: 'center' });
                
                // Línea separadora
                doc.setLineWidth(0.5);
                doc.line(20, 25, 190, 25);
                
                // Información general
                doc.setFont('helvetica', 'normal');
                doc.setFontSize(12);
                doc.text(`Fecha: ${date}`, 20, 35);
                doc.text(`Estudiante: ${studentName}`, 20, 45);
                
                // Resultados
                doc.setFont('helvetica', 'bold');
                doc.setFontSize(14);
                doc.text('RESULTADOS:', 20, 60);
                
                doc.setFont('helvetica', 'normal');
                doc.setFontSize(12);
                doc.text(`Respuestas correctas: ${score}/${totalQuestions}`, 20, 70);
                doc.text(`Porcentaje obtenido: ${percentage}%`, 20, 80);
                
                // Estado (aprobado/no aprobado)
                doc.setFont('helvetica', 'bold');
                if (passed) {
                    doc.setTextColor(39, 174, 96); // Verde para aprobado
                    doc.text('Estado: APROBADO', 20, 90);
                } else {
                    doc.setTextColor(231, 76, 60); // Rojo para no aprobado
                    doc.text('Estado: NO APROBADO', 20, 90);
                }
                
                // Desglose de respuestas
                doc.setTextColor(0, 0, 0);
                doc.setFont('helvetica', 'bold');
                doc.setFontSize(14);
                doc.text('DESGLOSE DE RESPUESTAS:', 20, 105);
                
                // Añadir desglose de cada pregunta
                const questions = [
                    "¿Cuál es la etiqueta HTML correcta para crear una lista no ordenada?",
                    "¿Cuándo deberías usar una lista ordenada (<ol>)?",
                    "¿Qué etiqueta se usa para cada elemento individual dentro de una lista?",
                    "¿Es posible anidar listas dentro de otras listas?",
                    "¿Cuál de estos ejemplos es mejor para una lista no ordenada?",
                    "¿Qué significa la etiqueta <dl> en HTML?",
                ];
                
                doc.setFont('helvetica', 'normal');
                doc.setFontSize(11);
                
                let yPosition = 115;
                for (let i = 1; i <= totalQuestions; i++) {
                    const questionKey = `q${i}`;
                    const isCorrect = userAnswers[questionKey] === correctAnswers[questionKey];
                    
                    // Si la posición Y es mayor a 270, crear una nueva página
                    if (yPosition > 270) {
                        doc.addPage();
                        yPosition = 20;
                    }
                    
                    doc.text(`${i}. ${questions[i-1]}`, 20, yPosition);
                    
                    if (isCorrect) {
                        doc.setTextColor(39, 174, 96); // Verde para correcto
                        doc.text('Correcto', 30, yPosition + 7);
                    } else {
                        doc.setTextColor(231, 76, 60); // Rojo para incorrecto
                        doc.text('Incorrecto', 30, yPosition + 7);
                    }
                    
                    doc.setTextColor(0, 0, 0);
                    yPosition += 15;
                }
                
                // Si la posición Y es mayor a 240, crear una nueva página
                if (yPosition > 240) {
                    doc.addPage();
                    yPosition = 20;
                }
                
                // Criterios de evaluación
                doc.setFont('helvetica', 'bold');
                doc.setFontSize(14);
                doc.text('CRITERIOS DE EVALUACIÓN:', 20, yPosition + 10);
                
                doc.setFont('helvetica', 'normal');
                doc.setFontSize(11);
                doc.text('• Aprobado: 70% o más (6+ respuestas correctas)', 20, yPosition + 20);
                doc.text('• No aprobado: Menos del 70% (menos de 6 respuestas correctas)', 20, yPosition + 30);
                
                // Recomendaciones
                doc.setFont('helvetica', 'bold');
                doc.setFontSize(14);
                doc.text('RECOMENDACIONES:', 20, yPosition + 45);
                
                doc.setFont('helvetica', 'normal');
                doc.setFontSize(11);
                if (passed) {
                    doc.text('¡Felicitaciones! Tienes un buen dominio de los conceptos básicos de HTML.', 20, yPosition + 55);
                } else {
                    doc.text('Te recomendamos repasar los conceptos y volver a intentarlo.', 20, yPosition + 55);
                }
                
                // Pie de página
                doc.setFont('helvetica', 'italic');
                doc.setFontSize(9);
                doc.text('Cuestionario generado automáticamente', 105, 280, { align: 'center' });
                doc.text('© 2025 - Sistema de Evaluación HTML', 105, 285, { align: 'center' });
                
                // Guardar el PDF
                doc.save(`Cuestionario_HTML_Resultados_${date.replace(/\//g, '-')}.pdf`);
            };
        }

        function restartQuiz() {
            // Reiniciar variables
            userAnswers = {};
            finalScore = 0;

            // Limpiar selecciones
            const radioButtons = document.querySelectorAll('input[type="radio"]');
            radioButtons.forEach(radio => {
                radio.checked = false;
                radio.closest('label').classList.remove('selected');
            });

            // Mostrar quiz y ocultar resultados
            document.getElementById('quiz').style.display = 'block';
            document.getElementById('results').style.display = 'none';

            // Scroll al inicio
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
